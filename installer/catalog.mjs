/**
 * catalog.mjs — one product catalog for install scopes and generated metadata.
 *
 * Command and host paths still live in contract.mjs. This file owns the product
 * identity and the skill tiers exposed by the installer and public docs.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(readFileSync(join(repoRoot, "package.json"), "utf8"));

export const product = {
  name: pkg.name.split("/").pop(),
  packageName: pkg.name,
  version: pkg.version,
  description: pkg.description,
  license: pkg.license,
  repository: "https://github.com/adeerkhan/vitruvius",
  author: { name: "Adeer Khan", url: "https://github.com/adeerkhan" },
  keywords: pkg.keywords,
};

export const tiers = {
  core: {
    label: "Core",
    description: "Lead research, verification, source reading, discovery, and provenance.",
    skills: [
      "vitruvius",
      "engineering-research",
      "verifier",
      "artifact-reading",
      "standards-lookup",
      "scholarly-research",
      "audit",
    ],
  },
  disciplines: {
    label: "Disciplines",
    description: "Domain evidence landscapes over the shared research method.",
    skills: ["mechanical", "software", "civil", "electrical", "architectural"],
  },
  advanced: {
    label: "Advanced workflows",
    description: "Specialized research jobs and output helpers.",
    skills: [
      "gap-analysis",
      "evidence-ranking",
      "design-alternatives",
      "fmea-brainstorm",
      "hypothesis-generation",
      "peer-review",
      "compare",
      "review",
      "summarize",
      "eli5",
      "simplified-technical-english",
      "research-to-post",
      "habit",
      "vitruvius-help",
    ],
  },
  applications: {
    label: "Applications",
    description: "End-to-end workflows for a specific job.",
    skills: ["proposal"],
  },
};

export const scopes = ["core", "disciplines", "advanced", "applications", "full"];

export function skillsForScope(scope) {
  if (!scopes.includes(scope)) throw new Error(`unknown install scope: ${scope}`);
  if (scope === "full") return Object.values(tiers).flatMap((tier) => tier.skills);
  return [...tiers[scope].skills];
}
