# Installation and upgrades

Use Node.js 22 or later, npm and Git. The CLI and generated projects download the factory from public GitHub Releases. Your package manager also needs access to the registries for the language tools you select.

## Start or adopt

From an empty Git repository, run:

```sh
npm exec --yes --package=https://github.com/krackenberg/agentic-factory-public/releases/download/v0.3.0/agentic-factory-0.3.0.tgz -- factory init
npm exec -- factory check --level 3
```

TypeScript (preset `ts`) is the default. For an existing project add `--adopt` on a working branch. Examine the JSON report and reconcile collisions before committing. Select a higher level with `--level 4`, `5`, `6` or `7`. To promote an existing installation, use the local CLI, for example `npm exec -- factory init --level 6`.

| Preset | Prepare before running its checks |
| --- | --- |
| ts | npm installs TypeScript and Vitest. |
| python | Activate a CPython 3.12 virtual environment with mypy 2.4.1, pytest 9.2.0 and Ruff 0.17.6. |
| go | Install Go 1.27.4 and golangci-lint 2.15.0. |
| jvm | Set JAVA_HOME to JDK 21. The Gradle wrapper downloads the build tools. |
| dotnet | Install the .NET 10.0.404 SDK and allow NuGet restore. |

## Upgrade

Run `npm exec -- factory upgrade`. The CLI checks stable version tags in this public repository and uses the matching release asset. Inspect the output for locally edited files and their proposed .factory-new counterparts. Commit resolved changes. Use `--pr` for the upgrade branch and draft PR flow with an authenticated GitHub CLI. Keep the lockfile and .factory/manifest.json in version control.
