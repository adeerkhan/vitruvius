import { strict as assert } from "node:assert";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

import { makeTempDir, removeTempDir } from "../_support/temp-dir.mjs";

// provenance-bind.mjs: the binding block is mechanical, idempotent, and it
// refuses a stale artifact or a goal-check record bound to something else.

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const script = join(repoRoot, "scripts", "provenance-bind.mjs");
const dir = makeTempDir("vitruvius-provenance-bind-");
const sha = (text) => createHash("sha256").update(text).digest("hex");

function run(args) {
  return spawnSync(process.execPath, [script, ...args], { encoding: "utf8", cwd: repoRoot });
}

try {
  const finalPath = join(dir, "brief.md");
  const provenancePath = join(dir, "brief.provenance.md");
  const goalPath = join(dir, "goal-check.json");
  const final = "# Brief\n\nA short answer.\n";
  writeFileSync(finalPath, final);
  writeFileSync(
    provenancePath,
    [
      "# Provenance: test",
      "- **Artifact:** `brief.md`",
      "- **Final artifact:** `stale.md`",
      "- **Final bytes:** `1`",
      "- **Craft pass:** old",
      "",
      "## Binding",
      "- **Final SHA-256:** `" + "0".repeat(64) + "`",
      "",
    ].join("\n"),
  );
  writeFileSync(
    goalPath,
    JSON.stringify(
      {
        final: { path: "brief.md", sha256: sha(final), bytes: Buffer.byteLength(final) },
        report: "## Goal Check: DONE\n\nE2E: scope=pass prompt=pass gates=G1:pass,G2:pass,G3:pass flaws=0 resolved=0 unresolved=0 ran=checked the brief",
      },
      null,
      2,
    ),
  );

  // --- 1. Bind, replacing stale and duplicated lines ---------------------
  {
    const result = run([finalPath, provenancePath, "--goal-check", goalPath, "--craft", "direction; audit; changes; swap test"]);
    assert.equal(result.status, 0, result.stderr);
    const text = readFileSync(provenancePath, "utf8");
    assert.equal((text.match(/Final artifact:/g) || []).length, 1, "one Final artifact");
    assert.equal((text.match(/Final SHA-256:/g) || []).length, 1, "one Final SHA-256");
    assert.equal((text.match(/Final bytes:/g) || []).length, 1, "one Final bytes");
    assert.equal((text.match(/GOAL-CHECK:/g) || []).length, 1, "one GOAL-CHECK");
    assert.equal((text.match(/Craft pass:/g) || []).length, 1, "one Craft pass");
    assert.match(text, new RegExp(`Final SHA-256:\\*\\* \`${sha(final)}\``));
    assert.match(text, /Final artifact:\*\* `brief\.md`/);
    assert.match(text, /GOAL-CHECK:\*\* E2E: scope=pass/);
    assert.match(text, /Craft pass:\*\* direction; audit; changes; swap test/);
    assert.doesNotMatch(text, /stale\.md/);
  }

  // --- 2. Idempotent ------------------------------------------------------
  {
    const before = readFileSync(provenancePath, "utf8");
    const again = run([finalPath, provenancePath, "--goal-check", goalPath, "--craft", "direction; audit; changes; swap test"]);
    assert.equal(again.status, 0, again.stderr);
    assert.equal(readFileSync(provenancePath, "utf8"), before, "a second binding run must not change the file");
  }

  // --- 3. --check passes, and fails after the artifact changes ------------
  {
    assert.equal(run([finalPath, provenancePath, "--check"]).status, 0);
    writeFileSync(finalPath, final + "Repaired.\n");
    const stale = run([finalPath, provenancePath, "--check"]);
    assert.equal(stale.status, 1, "a changed artifact must fail the check");
    assert.match(stale.stderr, /does not match the artifact/);
  }

  // --- 4. A goal-check record bound to another artifact is refused --------
  {
    const other = join(dir, "other.json");
    writeFileSync(other, JSON.stringify({ final: { sha256: "1".repeat(64), bytes: 1 }, report: "E2E: x" }));
    const result = run([finalPath, provenancePath, "--goal-check", other]);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /does not bind this final artifact/);
  }

  // --- 5. A record without an E2E line is refused -------------------------
  {
    const current = readFileSync(finalPath, "utf8"); // case 3 changed the artifact
    const noE2e = join(dir, "no-e2e.json");
    writeFileSync(noE2e, JSON.stringify({ final: { sha256: sha(current), bytes: Buffer.byteLength(current) }, report: "no line" }));
    const result = run([finalPath, provenancePath, "--goal-check", noE2e]);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /no E2E line/);
  }

  console.log("PASS: provenance binding is mechanical, idempotent, and refuses a stale or misbound record");
} finally {
  removeTempDir(dir);
}
