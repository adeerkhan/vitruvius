import { strict as assert } from "node:assert";
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { makeTempDir, removeTempDir } from "../_support/temp-dir.mjs";

// e1-preflight.mjs: a run must not be dispatched against a stale install.
// The regression it prevents is real: a post-fix batch measured the old skill
// because the host install was from an earlier date.

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const script = join(repoRoot, "scripts", "e1-preflight.mjs");
const skillsDir = join(repoRoot, "skills");

function run(root, extra = []) {
  return spawnSync(process.execPath, [script, "--root", root, "--json", ...extra], { encoding: "utf8", cwd: repoRoot });
}

/** An install root that is byte-identical to the working tree. */
function freshRoot(dir) {
  const root = join(dir, "vitruvius");
  for (const entry of readdirSync(skillsDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const source = join(skillsDir, entry.name, "SKILL.md");
    try {
      cpSync(source, join(root, entry.name, "SKILL.md"), { recursive: true });
    } catch {
      // a skill directory without SKILL.md is not part of the catalog
    }
  }
  return root;
}

const dir = makeTempDir("vitruvius-e1-preflight-");
try {
  const root = freshRoot(dir);

  // --- 1. A matching install passes ---------------------------------------
  {
    const result = run(root);
    assert.equal(result.status, 0, `a fresh install must pass:\n${result.stdout}${result.stderr}`);
    const report = JSON.parse(result.stdout);
    assert.equal(report.stale.length, 0);
    assert.equal(report.fresh, report.skills);
  }

  // --- 2. A different version is stale ------------------------------------
  {
    const path = join(root, "verifier", "SKILL.md");
    const original = readFileSync(path, "utf8");
    writeFileSync(path, original.replace(/version: "[^"]+"/, 'version: "9.9.9"'));
    const result = run(root);
    assert.equal(result.status, 1, "a version mismatch must fail");
    const report = JSON.parse(result.stdout);
    assert.deepEqual(report.stale, ["verifier"]);
    const row = report.rows.find((entry) => entry.skill === "verifier");
    assert.equal(row.state, "stale");
    assert.equal(row.installed.version, "9.9.9");
    writeFileSync(path, original);
  }

  // --- 3. Same version, different content is stale -----------------------
  {
    const path = join(root, "audit", "SKILL.md");
    const original = readFileSync(path, "utf8");
    writeFileSync(path, `${original}\nA line the working tree does not have.\n`);
    const result = run(root);
    assert.equal(result.status, 1, "a content mismatch at the same version must fail");
    const row = JSON.parse(result.stdout).rows.find((entry) => entry.skill === "audit");
    assert.equal(row.state, "stale");
    assert.equal(row.tree.version, row.installed.version, "the case must be same-version");
    writeFileSync(path, original);
  }

  // --- 4. A missing skill is named ---------------------------------------
  {
    const path = join(root, "compare", "SKILL.md");
    const original = readFileSync(path, "utf8");
    rmSync(path);
    const missing = run(root);
    assert.equal(missing.status, 1, "a missing installed skill must fail");
    const row = JSON.parse(missing.stdout).rows.find((entry) => entry.skill === "compare");
    assert.equal(row.state, "missing");
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, original);
    const result = run(root);
    assert.equal(result.status, 0, "restored install passes again");
  }

  // --- 5. A missing root fails with the refresh command -------------------
  {
    const result = run(join(dir, "no-such-root"));
    assert.equal(result.status, 1);
    const report = JSON.parse(result.stdout);
    assert.equal(report.rows.every((entry) => entry.state === "missing"), true);
  }

  // --- 6. Human output names the refresh command -------------------------
  {
    const missing = join(dir, "empty-root");
    mkdirSync(missing, { recursive: true });
    const result = spawnSync(process.execPath, [script, "--root", missing], { encoding: "utf8", cwd: repoRoot });
    assert.equal(result.status, 1);
    assert.match(result.stdout, /installer\/install\.mjs --global --host opencode --scope full --force/);
  }

  console.log("PASS: preflight passes a matching install and names a stale, same-version-stale, or missing skill");
} finally {
  removeTempDir(dir);
}
