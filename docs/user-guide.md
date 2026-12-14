# User guide

1. Install or adopt the factory and select a language and level. Commit the scaffold and lockfile. [Install and upgrade](install-and-upgrade.md)
2. At Level 4, describe outcomes and write tests citing each requirement. Run `npm exec -- factory trace --strict`. [Requirements workflow](requirements-workflow.md)
3. At Level 5, scope the diff with `npm exec -- factory review-scope --base main`, run the selected independent reviewers, and check their reports with `npm exec -- factory review-gate`. Adapt the testing and patterns guides to your project. [Review contract](review-contract.md)
4. At Level 6, run `npm exec -- factory gate`. In another clone, run `npm ci` and `npm run setup` to enable the commit hook. The generated CI workflow runs the same project checks.
5. At Level 7, configure an approved worker and reviewer, commit a task from `templates/TASK.md`, and run `npm exec -- factory dispatch run TASK`. Inspect `factory dispatch status`. Repeated identical gate failures, timeouts and exhausted task budgets end the run. Resolve escalations before retrying. Explicit publication creates a draft; a human decides whether to merge. [Background tasks](background-agents.md)

[Configuration](configuration.md) · [CLI reference](cli.md) · [Architecture](factory-architecture.md)
