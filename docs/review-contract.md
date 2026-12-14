# Review contract

Every review subagent ends its final message with this block. `scripts/review-gate.mjs` parses it, so the format is not optional.

```
VERDICT: PASS | FINDINGS
FINDING: <CRITICAL|HIGH|MEDIUM|LOW> | <path:line> | <what is wrong> | <how to fix it>
```

## Rules
- Exactly one `VERDICT` line. `PASS` means zero `FINDING` lines; `FINDINGS` means at least one.
- One finding per line, four fields separated by `|`. Do not use `|` inside a field.
- Severity:
  - CRITICAL: exploitable now, or leaks data across users or tenants.
  - HIGH: violates a rule in `AGENTS.md` or a requirement in `specs/`, or is a clear defect.
  - MEDIUM: likely bug, missing test, or hardening gap.
  - LOW: polish.
- CRITICAL and HIGH from a non-advisory reviewer block the change. Advisory reviewers (currently `review-complexity`) never block.
- Cite a `path:line`. If you cannot point at a line, it is not a finding.
- Review only your scope: your entry in `.review/scope.json`. No praise, no restating the diff.
- You are read-only. Never edit files.
- If you cannot complete the review (missing input, unreadable patch), return `VERDICT: FINDINGS` with one HIGH finding saying why. Never return `PASS` for work you did not do.

## What the gate does with this
- A reviewer that did not run, or whose output does not parse, is never a pass: the decision is INCOMPLETE (exit 2).
- Any blocking finding gives REQUEST_CHANGES (exit 1), even if another reviewer is missing.
- Otherwise APPROVE (exit 0). If no reviewer applies to the change, NO_REVIEW_NEEDED (exit 0).
