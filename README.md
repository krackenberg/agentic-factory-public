# Agentic Factory

Install requirements tracing, independent code review, a shared quality gate and scoped background tasks into a Git project. Choose TypeScript, Python, Go, JVM or .NET and adopt the checks at your team's pace.

## Quickstart

With Node.js 22+, npm and Git installed, run these commands in a new directory:

```sh
git init
npm exec --yes --package=https://github.com/krackenberg/agentic-factory-public/releases/download/v0.3.0/agentic-factory-0.3.0.tgz -- factory init
npm exec -- factory check --level 3
```

The package downloads directly from [GitHub Releases](https://github.com/krackenberg/agentic-factory-public/releases). No package registry login is required for the factory. Model-backed tasks and draft publication require their own credentials.

## Level progression

| Level | Capability |
| --- | --- |
| 3 | Shared project instructions, language tooling and checks |
| 4 | Requirements and test traceability |
| 5 | Independent, read-only review |
| 6 | A gate shared by local hooks and CI |
| 7 | A bounded worker loop and reviewed draft pull requests |

[User guide](docs/user-guide.md) · [Installation and adoption](docs/install-and-upgrade.md) · [CLI](docs/cli.md) · [Configuration](docs/configuration.md) · [Architecture](docs/factory-architecture.md)
