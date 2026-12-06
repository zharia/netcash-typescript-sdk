# Authoritative AI agent instructions

## Branch policy — mandatory

- Perform all development directly on the dedicated `development` branch.
- Do not create task, feature, fix, sprint, or other short-lived branches.
- Do not commit development work to `main`.
- Existing automated dependency branches may be reviewed and merged into `development`; they are not a model for human/agent development.
- Target all development pull requests at `development`. Release promotion to `main` is a separate, deliberate operation.
- Before every write, verify the target ref is `development`. Use explicit branch/ref parameters; never rely on the repository default branch.

## Project tracking policy — mandatory

- **Do not use GitHub Issues for project management, task tracking, defects, questions, milestone gates, or acceptance.**
- Track all work exclusively in version-controlled repository documentation.
- Use `milestones/roadmap.md` for milestone state and dependencies.
- Use `milestones/M00x/README.md` and `milestones/sprints/` for scope, tasks, progress, blockers, evidence and completion.
- Use `docs/decisions/` for durable technical/product decisions and `TECHNICAL_DEBT.md` plus the relevant domain limitation registers for deferred work.
- Keep gate decisions and acceptance evidence in the relevant milestone directory.
- Update the roadmap and relevant tracking documents in the same change that completes or materially changes work.
- Do not create a GitHub Issue and then link to it as the canonical record. The repository is the canonical project-management system.
- Pull requests may be used only when a workflow explicitly requires review/merge; they are not a substitute for the repository's work records.

Read README, project charter, initial specification, architecture, ontology, security, quality, source register, roadmap, active milestone and assigned sprint before acting.

Hard rules: Never invent Netcash behaviour; unknowns go in docs/api/known-limitations.md. This is a Netcash-specific SDK, not a generic provider abstraction. Preserve wire fidelity and separate contracts from ergonomic SDK APIs. Research and contract discovery precede implementation. Never automatically retry potentially non-idempotent financial mutations without official evidence and tests. HTTP success or browser return is not proof of payment. Never log/commit service keys, merchant tokens, cardholder data or sensitive payloads. Prefer hosted flows; no raw card data absent approved review. No floating-point money or silent rounding. Validate inputs and provider responses; preserve unknown statuses. No public any without exception. Distinguish payment intention, instruction, attempt, provider transaction, notification and settlement. Every operation needs official source, tests, docs and coverage updates. Live tests are opt-in, isolated and owner-approved. Material decisions require ADRs.

Workflow: Research -> source capture -> contract discovery -> domain modelling -> specification -> implementation -> unit/contract/integration tests -> security review -> documentation -> verification -> acceptance. Work only in assigned sprint. Report changed files, evidence, commands/results, skipped tests and remaining work. Compiling is not completion.

Use pnpm only, native ESM and strict TypeScript. Pin toolchain in M001. Never weaken guards. Repository map: contracts/ provider evidence; src/ SDK; tests/ verification; docs/ architecture/API/security; milestones/ plans and project tracking; development/ gates/guards; .agents/ agent procedures; scripts/ tooling; examples/ public API examples.
