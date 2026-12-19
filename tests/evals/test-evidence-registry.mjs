import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { validateEvidenceRegistry } from "../../scripts/evidence-registry-check.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const registry = JSON.parse(readFileSync(join(root, "evals", "evidence-registry.json"), "utf8"));

const valid = validateEvidenceRegistry(registry, root);
assert.deepEqual(valid.errors, [], `registry must pass:\n${valid.errors.join("\n")}`);
assert.ok(valid.metrics >= 7);

const missingArtifact = structuredClone(registry);
missingArtifact.metrics[0].artifacts.push("tasks/benchmark/does-not-exist.md");
assert.ok(validateEvidenceRegistry(missingArtifact, root).errors.some((error) => /artifact does not exist/.test(error)));

const hiddenBlocker = structuredClone(registry);
// Find the blocked metric by status, not by position: appending a verified
// metric must not quietly turn this check into a no-op.
const blockedMetric = hiddenBlocker.metrics.find((metric) => metric.status === "blocked");
assert.ok(blockedMetric, "the registry has a blocked metric to mutate");
blockedMetric.model = "unknown";
assert.ok(validateEvidenceRegistry(hiddenBlocker, root).errors.some((error) => /blocked metric must say which user input/.test(error)));

const privateClaim = structuredClone(registry);
privateClaim.metrics[0].claim = "This claim exists only in the registry.";
assert.ok(validateEvidenceRegistry(privateClaim, root).errors.some((error) => /not present on a public surface/.test(error)));

console.log("PASS: evidence registry binds public metrics to artifacts and refuses hidden blockers or private claims");
