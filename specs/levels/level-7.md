# Level 7 — Background Agents

**Goal:** work runs without a person watching and comes back as something a person can review. The human owns intent and review, not logistics. Requirements: `specs/background-agents/REQUIREMENTS.md`.

## Acceptance checks (`npm run check:level -- 7`, includes Levels 3 to 6)
- [ ] `scripts/dispatch.mjs`, its modules in `scripts/lib/` and `dispatch.config.json` exist; the config names a worker and a review command and two different model labels
- [ ] `.claude/worker-settings.json` denies `git push` and `gh`; `.claude/settings.json` denies edits to the dispatcher, its modules, the config and the worker profile
- [ ] `package.json` defines `dispatch`; `.gitignore` lists `.agent/`
- [ ] Every file in `tasks/` passes the dispatcher's own task validation
- [ ] `templates/TASK.md` has the front matter fields; `docs/background-agents.md` exists; `AGENTS.md` still fits in 100 lines
- [ ] Typecheck and all tests pass, including `tests/scripts/dispatch-*.test.ts`
