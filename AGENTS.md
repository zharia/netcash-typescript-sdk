# Authoritative AI agent instructions

## Branch policy — mandatory

- Perform all development directly on the dedicated `development` branch.
- Do not create task, feature, fix, sprint, or other short-lived branches.
- Do not commit development work to `main`.
- Existing automated dependency branches may be reviewed and merged into `development`; they are not a model for human/agent development.
- Target all development pull requests at `development`. Release promotion from `development` to `main` is a separate, deliberate operation.
- Before every write, verify the target ref is `development`. Use explicit branch/ref parameters; never rely on the repository default branch.

Read README, project charter, initial specification, architecture, ontology, security, quality, source register, roadmap, active milestone and assigned sprint before acting.

Hard rules: Never invent Netcash behaviour; unknowns go in docs/api/known-limitations.md. This is a Netcash-specific SDK, not a generic provider abstraction. Preserve wire fidelity and separate contracts from ergonomic SDK APIs. Research and contract discovery precede implementation. Never automatically retry potentially non-idempotent financial mutations without official evidence and tests. HTTP success or browser return is not proof of payment. Never log/commit service keys, merchant tokens, cardholder data or sensitive payloads. Prefer hosted flows; no raw card data absent approved review. No floating-point money or silent rounding. Validate inputs and provider responses; preserve unknown statuses. No public any without exception. Distinguish payment intention, instruction, attempt, provider transaction, notification and settlement. Every operation needs official source, tests, docs and coverage updates. Live tests are opt-in, isolated and owner-approved. Material decisions require ADRs.

Workflow: Research -> source capture -> contract discovery -> domain modelling -> specification -> implementation -> unit/contract/integration tests -> security review -> documentation -> verification -> acceptance. Work only in assigned sprint. Report changed files, evidence, commands/results, skipped tests and remaining work. Compiling is not completion.

Use pnpm only, native ESM and strict TypeScript. Pin toolchain in M001. Never weaken guards. Repository map: contracts/ provider evidence; src/ SDK; tests/ verification; docs/ architecture/API/security; milestones/ plans; development/ gates/guards; .agents/ agent procedures; scripts/ tooling; examples/ public API examples.
