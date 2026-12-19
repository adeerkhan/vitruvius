import { strict as assert } from "node:assert";
import { spawnSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { checkSources, validateSource } from "../../scripts/source-drift.mjs";
import { makeTempDir, removeTempDir } from "../_support/temp-dir.mjs";

// source-drift: a re-check reports drift, and an unreachable registry is never
// recorded as "unchanged". The fetch is injected, so no test touches the network.

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const script = join(repoRoot, "scripts", "source-drift.mjs");

const crossref = (message) => async () => ({ ok: true, status: 200, json: async () => ({ message }) });
const arxivXml = (title, id) =>
  `<?xml version="1.0"?><feed><entry><id>${id}</id><title>${title}</title><updated>2026-12-19T00:00:00Z</updated></entry></feed>`;

const published = {
  id: "S1",
  doi: "10.1000/example",
  title: "Retraction-aware evidence ranking",
  year: 2024,
  venue: "Journal of Research Methods",
};

// --- 1. A matching registry record is unchanged ---------------------------
{
  const report = await checkSources([published], {
    today: "2026-12-19",
    fetchImpl: crossref({
      title: ["Retraction-aware evidence ranking"],
      issued: { "date-parts": [[2024]] },
      "container-title": ["Journal of Research Methods"],
    }),
  });
  assert.equal(report.checked_on, "2026-12-19");
  assert.equal(report.results[0].status, "unchanged");
  assert.deepEqual(report.results[0].fields, []);
}

// --- 2. A changed title or year is reported field by field ----------------
{
  const report = await checkSources([published], {
    today: "2026-12-19",
    fetchImpl: crossref({
      title: ["A different title"],
      issued: { "date-parts": [[2025]] },
      "container-title": ["Journal of Research Methods"],
    }),
  });
  const result = report.results[0];
  assert.equal(result.status, "changed");
  assert.deepEqual(result.fields.map((field) => field.field).sort(), ["title", "year"]);
  assert.equal(result.fields.find((field) => field.field === "year").live, 2025);
}

// --- 3. A retraction update outranks a field change -----------------------
{
  const report = await checkSources([published], {
    today: "2026-12-19",
    fetchImpl: crossref({
      title: ["Retraction-aware evidence ranking"],
      "update-to": [{ type: "retraction", DOI: "10.1000/notice" }],
    }),
  });
  assert.equal(report.results[0].status, "retracted");
  assert.match(report.results[0].notes, /retraction/);
}

// --- 4. An expression of concern is named, not hidden --------------------
{
  const report = await checkSources([published], {
    today: "2026-12-19",
    fetchImpl: crossref({ "update-to": [{ type: "expression_of_concern" }] }),
  });
  assert.equal(report.results[0].status, "retracted");
  assert.match(report.results[0].notes, /expression of concern/);
}

// --- 5. An unreachable registry is unavailable, never unchanged ----------
{
  const report = await checkSources([published], {
    today: "2026-12-19",
    fetchImpl: async () => {
      throw new Error("ECONNREFUSED");
    },
  });
  assert.equal(report.results[0].status, "unavailable");
  assert.match(report.results[0].notes, /could not check/);
  assert.equal(report.results[0].live, null);
}

// --- 6. An HTTP error is unavailable too ---------------------------------
{
  const report = await checkSources([published], {
    today: "2026-12-19",
    fetchImpl: async () => ({ ok: false, status: 429 }),
  });
  assert.equal(report.results[0].status, "unavailable");
  assert.match(report.results[0].notes, /HTTP 429/);
}

// --- 7. An arXiv version bump is drift -----------------------------------
{
  const preprint = { id: "S2", arxiv: "2401.12345v2", title: "A benchmark for propagation" };
  const report = await checkSources([preprint], {
    today: "2026-12-19",
    fetchImpl: async () => ({ ok: true, status: 200, text: async () => arxivXml("A benchmark for propagation", "http://arxiv.org/abs/2401.12345v3") }),
  });
  const result = report.results[0];
  assert.equal(result.registry, "arxiv");
  assert.equal(result.status, "changed");
  assert.deepEqual(result.fields, [{ field: "version", recorded: "2", live: "3" }]);
}

// --- 8. The same arXiv version is unchanged ------------------------------
{
  const preprint = { id: "S2", arxiv: "2401.12345v2", title: "A benchmark for propagation" };
  const report = await checkSources([preprint], {
    today: "2026-12-19",
    fetchImpl: async () => ({ ok: true, status: 200, text: async () => arxivXml("A benchmark for propagation", "http://arxiv.org/abs/2401.12345v2") }),
  });
  assert.equal(report.results[0].status, "unchanged");
}

// --- 9. A dead URL is unavailable ----------------------------------------
{
  const report = await checkSources([{ id: "S3", url: "https://example.com/paper" }], {
    today: "2026-12-19",
    fetchImpl: async () => ({ ok: false, status: 404 }),
  });
  assert.equal(report.results[0].status, "unavailable");
  assert.match(report.results[0].notes, /HTTP 404/);
}

// --- 10. A source with no identifier is invalid --------------------------
assert.ok(validateSource({ id: "S4" }).some((error) => /doi, arxiv id, or url/.test(error)));
assert.deepEqual(validateSource(published), []);
assert.ok(validateSource({ id: "S5", doi: "not-a-doi" }).some((error) => /not a DOI/.test(error)));

// --- 11. An impossible checked_on is refused -----------------------------
await assert.rejects(() => checkSources([published], { today: "2026-13-40" }), /not a real date/);

// --- 12. The CLI refuses an invalid source without touching the network --
{
  const dir = makeTempDir("vitruvius-source-drift-");
  try {
    const path = join(dir, "sources.json");
    const fs = await import("node:fs");
    fs.writeFileSync(path, JSON.stringify({ sources: [{ id: "S1" }] }));
    const result = spawnSync(process.execPath, [script, path], { encoding: "utf8" });
    assert.equal(result.status, 2, "an invalid source is an input error");
    assert.match(result.stderr, /doi, arxiv id, or url/);
  } finally {
    removeTempDir(dir);
  }
}

console.log("PASS: source drift reports field changes and retractions, and never calls an unreachable registry unchanged");
