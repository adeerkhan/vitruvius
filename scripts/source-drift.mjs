#!/usr/bin/env node
// source-drift.mjs — re-check a recorded source against its registry.
//
// A finished brief rots: a DOI is retracted, an arXiv paper gains a version, a
// URL disappears. This reports the drift; it never edits the source record.
// Every outcome is evidence-backed: a registry that cannot be reached is
// `unavailable`, never `unchanged`.
//
// Usage:
//   node scripts/source-drift.mjs <sources.json> [--json] [--today YYYY-MM-DD]
//
// The input is one source, an array of sources, or an object with a `sources`
// array (an evidence ledger). A source is
//   { "id": "S1", "doi"?: "...", "arxiv"?: "...", "url"?: "...",
//     "title"?: "...", "year"?: 2024, "venue"?: "...",
//     "publication_status"?: "published" }
//
// Exit: 0 when every source is unchanged, 1 when any source drifted or could
// not be checked, 2 on an invalid input.

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const CROSSREF = "https://api.crossref.org/works/";
const ARXIV = "https://export.arxiv.org/api/query?id_list=";
const USER_AGENT = "vitruvius-source-drift/1.0 (https://github.com/adeerkhan/vitruvius)";
const STATUSES = ["unchanged", "changed", "retracted", "unavailable"];

function text(value) {
  return typeof value === "string" && value.trim() !== "";
}

function normalize(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function realDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value ?? ""))) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

export function validateSource(source, label = "source") {
  const errors = [];
  if (source === null || typeof source !== "object" || Array.isArray(source)) {
    return [`${label} must be an object`];
  }
  if (!text(source.id)) errors.push(`${label}.id must be non-empty`);
  if (!text(source.doi) && !text(source.arxiv) && !text(source.url)) {
    errors.push(`${label} must carry a doi, arxiv id, or url`);
  }
  if (source.doi !== undefined && !/^10\.\d{4,9}\/\S+$/i.test(String(source.doi))) errors.push(`${label}.doi is not a DOI`);
  if (source.arxiv !== undefined && !/^(\d{4}\.\d{4,5}|[a-z-]+(\.[a-z]{2})?\/\d{7})(v\d+)?$/i.test(String(source.arxiv))) {
    errors.push(`${label}.arxiv is not an arXiv id`);
  }
  if (source.url !== undefined) {
    try {
      const url = new URL(source.url);
      if (url.protocol !== "https:" && url.protocol !== "http:") errors.push(`${label}.url must be HTTP(S)`);
    } catch {
      errors.push(`${label}.url is not a URL`);
    }
  }
  return errors;
}

/** The recorded fields a registry can confirm, as label -> value. */
function recordedFields(source) {
  const fields = {};
  if (text(source.title)) fields.title = source.title;
  if (source.year !== undefined) fields.year = String(source.year);
  if (text(source.venue)) fields.venue = source.venue;
  if (text(source.arxiv) && /v\d+$/i.test(source.arxiv)) fields.version = source.arxiv.match(/v(\d+)$/i)[1];
  return fields;
}

function compare(recorded, live) {
  const fields = [];
  for (const [name, value] of Object.entries(recorded)) {
    const seen = live[name];
    if (seen === undefined) continue;
    const same = name === "year" || name === "version" ? String(seen) === String(value) : normalize(seen) === normalize(value);
    if (!same) fields.push({ field: name, recorded: value, live: seen });
  }
  return fields;
}

async function fetchJson(fetchImpl, url) {
  const response = await fetchImpl(url, { headers: { "user-agent": USER_AGENT, accept: "application/json" } });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

async function checkCrossref(source, fetchImpl) {
  const body = await fetchJson(fetchImpl, CROSSREF + encodeURIComponent(source.doi));
  const message = body?.message ?? {};
  const updates = Array.isArray(message["update-to"])
    ? message["update-to"].map((update) => String(update?.type ?? "")).filter(Boolean)
    : [];
  const flag = updates.find((type) => /retraction|expression.of.concern|concern/i.test(type));
  return {
    registry: "crossref",
    live: {
      title: message.title?.[0],
      year: message.issued?.["date-parts"]?.[0]?.[0],
      venue: message["container-title"]?.[0],
      type: message.type,
    },
    retraction: /retraction/i.test(flag ?? "") ? "retraction" : flag ? "expression of concern" : null,
  };
}

async function checkArxiv(source, fetchImpl) {
  const response = await fetchImpl(ARXIV + encodeURIComponent(source.arxiv), {
    headers: { "user-agent": USER_AGENT, accept: "application/atom+xml" },
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const xml = await response.text();
  const entry = /<entry>([\s\S]*?)<\/entry>/.exec(xml)?.[1] ?? "";
  if (!entry) throw new Error("no entry in the arXiv response");
  const id = /<id>([^<]+)<\/id>/.exec(entry)?.[1] ?? "";
  const live = {
    title: (/<title>([\s\S]*?)<\/title>/.exec(entry)?.[1] ?? "").replace(/\s+/g, " ").trim(),
    version: /v(\d+)\s*$/.exec(id.trim())?.[1],
  };
  return { registry: "arxiv", live, retraction: null };
}

async function checkUrl(source, fetchImpl) {
  const response = await fetchImpl(source.url, {
    method: "HEAD",
    headers: { "user-agent": USER_AGENT },
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return { registry: "url", live: {}, retraction: null };
}

/**
 * Check every source. Exported with an injectable fetch so the behavior is
 * testable without network access.
 *
 * @param {object[]} sources
 * @param {{ fetchImpl?: typeof fetch, today?: string }} [options]
 * @returns {Promise<{ checked_on: string, results: object[] }>}
 */
export async function checkSources(sources, { fetchImpl = fetch, today: checkedOn = today() } = {}) {
  if (!realDate(checkedOn)) throw new Error(`checked_on is not a real date: ${checkedOn}`);
  const results = [];
  for (const source of sources) {
    const recorded = recordedFields(source);
    const base = { id: source.id, recorded, checked_on: checkedOn };
    try {
      const check = text(source.doi)
        ? await checkCrossref(source, fetchImpl)
        : text(source.arxiv)
          ? await checkArxiv(source, fetchImpl)
          : await checkUrl(source, fetchImpl);
      const fields = compare(recorded, check.live);
      const status = check.retraction ? "retracted" : fields.length > 0 ? "changed" : "unchanged";
      results.push({
        ...base,
        registry: check.registry,
        status,
        live: check.live,
        fields,
        notes: check.retraction ? `the registry records an ${check.retraction}` : null,
      });
    } catch (error) {
      results.push({
        ...base,
        registry: text(source.doi) ? "crossref" : text(source.arxiv) ? "arxiv" : "url",
        status: "unavailable",
        live: null,
        fields: [],
        notes: `could not check: ${error.message}`,
      });
    }
  }
  return { checked_on: checkedOn, results };
}

function sourcesFrom(doc) {
  if (Array.isArray(doc)) return doc;
  if (Array.isArray(doc?.sources)) return doc.sources;
  return [doc];
}

async function main() {
  const argv = process.argv.slice(2);
  const path = argv.find((arg) => !arg.startsWith("--") && !/^\d{4}-\d{2}-\d{2}$/.test(arg));
  const json = argv.includes("--json");
  const todayIndex = argv.indexOf("--today");
  const checkedOn = todayIndex === -1 ? today() : argv[todayIndex + 1];
  if (!path) {
    console.error("usage: node scripts/source-drift.mjs <sources.json> [--json] [--today YYYY-MM-DD]");
    process.exit(2);
  }
  if (!realDate(checkedOn)) {
    console.error(`source-drift: --today needs a real ISO date, got "${checkedOn}"`);
    process.exit(2);
  }
  let doc;
  try {
    doc = JSON.parse(readFileSync(resolve(path), "utf8"));
  } catch (error) {
    console.error(`source-drift: cannot read ${path}: ${error.message}`);
    process.exit(2);
  }
  const sources = sourcesFrom(doc);
  const errors = sources.flatMap((source, index) => validateSource(source, `sources[${index}]`));
  if (errors.length > 0) {
    console.error(`source-drift: ${errors.join("; ")}`);
    process.exit(2);
  }
  const report = await checkSources(sources, { today: checkedOn });
  if (json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`Source drift, checked ${report.checked_on}`);
    for (const result of report.results) {
      console.log(`  ${result.status.toUpperCase().padEnd(10)} ${result.id} (${result.registry})${result.notes ? ` — ${result.notes}` : ""}`);
      for (const field of result.fields) {
        console.log(`      ${field.field}: recorded ${JSON.stringify(field.recorded)} → live ${JSON.stringify(field.live)}`);
      }
    }
    const counts = Object.fromEntries(STATUSES.map((status) => [status, report.results.filter((result) => result.status === status).length]));
    console.log(`\n${counts.unchanged} unchanged, ${counts.changed} changed, ${counts.retracted} retracted, ${counts.unavailable} unavailable`);
  }
  process.exit(report.results.every((result) => result.status === "unchanged") ? 0 : 1);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main();
}
