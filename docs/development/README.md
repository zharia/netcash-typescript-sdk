# Development Workflow

Required sequence: research -> source capture -> contract discovery -> ontology -> technical specification -> implementation -> tests -> security review -> documentation -> verification -> acceptance.

Use exact versions from [environment.md](environment.md). Use pnpm only, native ESM, strict TypeScript and frozen lockfile installs.

## Setup and verification

```sh
pnpm install --frozen-lockfile
pnpm verify
```

Scripts: `format:check`, `lint`, `typecheck`, `test`, `build`, `audit`, and aggregate `verify`. CI mirrors local verification.

## Branch and project tracking

All development is performed directly on the dedicated `development` branch. Do not create feature, task, fix or sprint branches, and do not commit development work to `main`.

**Project tracking lives in the repository, not GitHub Issues.** Do not create or use GitHub Issues for tasks, bugs, questions, blockers, milestone gates or acceptance. Maintain:

- [Roadmap](../../milestones/roadmap.md) for milestone status and dependencies.
- `milestones/M00x/` for milestone scope, task registers, progress, blockers and gate evidence.
- `milestones/sprints/` for sprint-level work and completion.
- `docs/decisions/` for durable decisions.
- [Technical debt](../../TECHNICAL_DEBT.md) and domain-specific limitation registers for deferred work.

Update tracking documents in the same commit as the work. The repository is the canonical project-management record. Pull requests, where operationally necessary, are review/merge mechanisms only and do not replace repository tracking.

## Testing and completion

Testing: unit for pure mapping/validation; contract for exact form/URL/callback semantics; integration with fake transport; public type tests; opt-in live tests. Live tests require dedicated test credentials and explicit owner approval.

Done means acceptance criteria pass, tests/docs/coverage updated, no guard violations, evidence attached and gate reviewer accepts. Report skipped tests and unresolved limitations explicitly.
