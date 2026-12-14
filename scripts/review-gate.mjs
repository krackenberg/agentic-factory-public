#!/usr/bin/env node
// Aggregates reviewer results (.review/results/<name>.md) into one decision.
// Exit codes: 0 APPROVE or NO_REVIEW_NEEDED, 1 REQUEST_CHANGES, 2 INCOMPLETE.
// A reviewer that did not run, or returned output this script cannot parse, never counts as a pass.
// Output format: docs/review-contract.md
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const DIR = ".review";
const scopePath = join(DIR, "scope.json");
if (!existsSync(scopePath)) {
  console.error("review-gate: .review/scope.json is missing; run scripts/review-scope.mjs first");
  process.exit(2);
}
const scope = JSON.parse(readFileSync(scopePath, "utf8"));

const FINDING = /^FINDING:\s*(CRITICAL|HIGH|MEDIUM|LOW)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*$/;
const problems = [];
const findings = [];

for (const r of scope.reviewers) {
  const file = join(DIR, "results", `${r.name}.md`);
  if (!existsSync(file)) {
    problems.push(`${r.name}: no result file; the reviewer did not run`);
    continue;
  }
  const lines = readFileSync(file, "utf8").split("\n").map((l) => l.trim());

  const verdictLines = lines.filter((l) => l.startsWith("VERDICT:"));
  if (verdictLines.length !== 1) {
    problems.push(`${r.name}: expected exactly one VERDICT line, found ${verdictLines.length}`);
    continue;
  }
  const verdict = verdictLines[0].slice("VERDICT:".length).trim();
  if (verdict !== "PASS" && verdict !== "FINDINGS") {
    problems.push(`${r.name}: VERDICT must be PASS or FINDINGS, got "${verdict}"`);
    continue;
  }

  const parsed = [];
  let malformed = false;
  for (const line of lines.filter((l) => l.startsWith("FINDING:"))) {
    const m = line.match(FINDING);
    if (!m) {
      problems.push(`${r.name}: malformed FINDING line: ${line}`);
      malformed = true;
      continue;
    }
    parsed.push({ reviewer: r.name, advisory: r.advisory, severity: m[1], where: m[2], what: m[3], fix: m[4] });
  }
  if (malformed) continue;

  if (verdict === "PASS" && parsed.length > 0) {
    problems.push(`${r.name}: VERDICT: PASS but ${parsed.length} FINDING line(s) present`);
    continue;
  }
  if (verdict === "FINDINGS" && parsed.length === 0) {
    problems.push(`${r.name}: VERDICT: FINDINGS but no FINDING lines`);
    continue;
  }
  findings.push(...parsed);
}

const isBlocking = (f) => !f.advisory && (f.severity === "CRITICAL" || f.severity === "HIGH");
const blocking = findings.filter(isBlocking);
const other = findings.filter((f) => !isBlocking(f));

let decision;
let code;
if (scope.reviewers.length === 0) {
  decision = "NO_REVIEW_NEEDED";
  code = 0;
} else if (blocking.length > 0) {
  decision = "REQUEST_CHANGES";
  code = 1;
} else if (problems.length > 0) {
  decision = "INCOMPLETE";
  code = 2;
} else {
  decision = "APPROVE";
  code = 0;
}

for (const f of blocking) {
  console.log(`BLOCKING  ${f.severity}  ${f.reviewer}  ${f.where}\n          ${f.what}\n          fix: ${f.fix}`);
}
if (other.length > 0) {
  console.log(`non-blocking findings: ${other.length}`);
  for (const f of other) console.log(`  ${f.severity}  ${f.reviewer}  ${f.where}  ${f.what}`);
}
for (const p of problems) console.log(`PROBLEM   ${p}`);
console.log(`\nDECISION: ${decision}`);
process.exit(code);
