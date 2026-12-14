# Level 5 — MCP and Skills

**Goal:** the agent can act, not just think, and review no longer depends on a human reading every diff. Capability comes from skills and scripts first, CLIs second, and MCP only where nothing else fits.

## Acceptance checks (`npm run check:level -- 5`, includes Levels 3 and 4)
- [ ] `pr-review` skill exists with matching `name` and a `description` containing "Use when"
- [ ] Five reviewer subagents exist, each read-only (no Write, Edit or Bash), each pinning its own `model:`, each citing `docs/review-contract.md`
- [ ] `scripts/review-scope.mjs`, `scripts/review-gate.mjs`, their black-box tests, `docs/review-contract.md` and `docs/tooling.md` exist
- [ ] `.review/` is gitignored
- [ ] Every server in `.mcp.json` is named in `docs/tooling.md`, and no secret is inline
- [ ] Typecheck and all tests pass, including `tests/scripts/`
