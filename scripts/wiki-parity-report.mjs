#!/usr/bin/env node
/**
 * Audit wiki HTML vs React port: section ids, svg/pre/table counts.
 * Wiki root: ../../wiki from repo root (override with WIKI_ROOT).
 * Output: stdout JSON + human summary.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.join(__dirname, "..");
const defaultWiki = path.join(repoRoot, "..", "wiki");

const WIKI_ROOT = process.env.WIKI_ROOT || defaultWiki;

const FILES = [
  { name: "gcp", file: "gcp-portfolio.html" },
  { name: "aws", file: "gitops-eks-portfolio.html" },
  { name: "flux", file: "flux-operator-kyverno.html" },
];

function stripComments(html) {
  return html.replace(/<!--[\s\S]*?-->/g, "");
}

/** Section ids: <section id="..."> or <div class="section" id="..."> or section-header with id */
function extractSectionIds(html) {
  const ids = new Set();
  const re = /<(?:section|div)[^>]*\sclass="[^"]*section[^"]*"[^>]*\s+id="([^"]+)"/gi;
  const re2 = /<section[^>]+id="([^"]+)"/gi;
  const re3 = /class="section-header[^"]*"[^>]*\s+id="([^"]+)"/gi;
  const re4 = /<div[^>]*class="section-header[^"]*"[^>]*id="([^"]+)"/gi;
  let m;
  while ((m = re.exec(html))) ids.add(m[1]);
  while ((m = re2.exec(html))) ids.add(m[1]);
  while ((m = re3.exec(html))) ids.add(m[1]);
  while ((m = re4.exec(html))) ids.add(m[1]);
  return [...ids].sort();
}

function countTags(html, tag) {
  const re = new RegExp(`<${tag}\\b`, "gi");
  return (html.match(re) || []).length;
}

function reportFile(label, absPath) {
  if (!fs.existsSync(absPath)) {
    return { label, path: absPath, error: "file not found" };
  }
  const raw = fs.readFileSync(absPath, "utf8");
  const html = stripComments(raw);
  const sectionIds = extractSectionIds(html);
  return {
    label,
    path: absPath,
    bytes: raw.length,
    lineCount: raw.split("\n").length,
    sectionIds,
    counts: {
      svg: countTags(html, "svg"),
      pre: countTags(html, "pre"),
      table: countTags(html, "table"),
    },
  };
}

const reports = FILES.map(({ name, file }) => reportFile(name, path.join(WIKI_ROOT, file)));

/** Suggested React mapping for audit checklist (maintain when porting). */
const REACT_MAP = {
  gcp: {
    page: "src/components/wiki/gcp/GcpWikiPage.tsx",
    content: "src/content/gcpPortfolio.ts",
    svgs: "src/components/wiki/gcp/*.tsx",
  },
  aws: {
    page: "src/components/wiki/aws-gitops/AwsGitopsWikiPage.tsx",
    content: "src/content/awsGitopsExtended.ts",
  },
  flux: {
    page: "src/components/wiki/flux/FluxWikiPage.tsx",
    content: "src/content/fluxWikiDetailedSections.ts",
    toc: "src/content/fluxKyvernoWiki.ts",
  },
};

const out = {
  wikiRoot: WIKI_ROOT,
  parityTier: "semantic",
  note: "See src/config/wikiParity.ts — Tier A default (full prose/tables/code; diagrams equivalent or noted).",
  reactMap: REACT_MAP,
  files: reports,
};

const jsonOut = JSON.stringify(out, null, 2);
console.log(jsonOut);

const outPath = path.join(repoRoot, "scripts", "wiki-parity-output.json");
fs.writeFileSync(outPath, jsonOut, "utf8");
console.error(`\n# Wrote ${outPath}\n`);

let missing = reports.filter((r) => r.error);
if (missing.length) {
  console.error("\n# Missing wiki files — set WIKI_ROOT to duynhlab/wiki clone\n");
  missing.forEach((m) => console.error(`- ${m.path}`));
  process.exit(1);
}

console.error("\n# Summary\n");
reports.forEach((r) => {
  if (r.error) return;
  console.error(
    `${r.label}: ${r.lineCount} lines, sections=${r.sectionIds.length}, svg=${r.counts.svg}, pre=${r.counts.pre}, table=${r.counts.table}`,
  );
  console.error(`  ids: ${r.sectionIds.join(", ")}`);
});
