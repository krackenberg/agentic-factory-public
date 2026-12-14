# Level 6 — Harness Engineering

**Goal:** the environment, not the agent's memory, stops bad work. Checks run automatically (backpressure) and the agent cannot weaken or skip them (security boundaries).

## Acceptance checks (`npm run check:level -- 6`, includes Levels 3 to 5)
- [ ] `gate.steps.json` and `scripts/gate.mjs` exist; `npm run gate` and `npm run setup` are defined
- [ ] `.githooks/pre-commit` is executable and calls `scripts/gate.mjs` (a test also asserts git tracks it with mode 100755)
- [ ] `.github/workflows/ci.yml` exists (tests assert it calls the gate with `permissions: contents: read`, pinned actions and no persisted token)
- [ ] `.claude/settings.json` parses and registers PreToolUse, PostToolUse and Stop hooks (tests assert the deny and allow rules and the hook timeouts)
- [ ] `.harness/` is gitignored
- [ ] `docs/harness.md` exists; `AGENTS.md` still fits in 100 lines
- [ ] Typecheck and all tests pass, including the harness tests under `tests/scripts/`
