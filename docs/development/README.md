# Development Workflow

Required sequence: research -> source capture -> contract discovery -> ontology -> technical specification -> implementation -> tests -> security review -> documentation -> verification -> acceptance.

Use exact versions from [environment.md](environment.md). Use pnpm only, native ESM, strict TypeScript and frozen lockfile installs.

## Setup and verification

```sh
pnpm install --frozen-lockfile
pnpm verify
```

Scripts: `format:check`, `lint`, `typecheck`, `test`, `build`, `audit`, and aggregate `verify`. CI mirrors local verification. The pnpm lockfile and Nix lock still require generation in a real pinned environment; G0 is not accepted until these and the full checks are complete.

Use focused branches and conventional commits. Every PR references milestone/sprint and states evidence, tests and risk.

Testing: unit for pure mapping/validation; contract for exact form/URL/callback semantics; integration with fake transport; public type tests; opt-in live tests. Live tests require dedicated test credentials and explicit owner approval.

Done means acceptance criteria pass, tests/docs/coverage updated, no guard violations, evidence attached and gate reviewer accepts.
