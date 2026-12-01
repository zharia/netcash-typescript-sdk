# Development Workflow

Required sequence: research -> source capture -> contract discovery -> ontology -> technical specification -> implementation -> tests -> security review -> documentation -> verification -> acceptance.

M001 pins Node LTS, pnpm, TypeScript, build/test/lint/format tools and Nix. Use pnpm only, native ESM, strict TypeScript and frozen lockfile installs.

Use focused branches and conventional commits. Every PR references milestone/sprint and states evidence, tests and risk.

Testing: unit for pure mapping/validation; contract for exact form/URL/callback semantics; integration with fake transport; public type tests; opt-in live tests. Live tests require dedicated test credentials and explicit owner approval.

Done means acceptance criteria pass, tests/docs/coverage updated, no guard violations, evidence attached and gate reviewer accepts.
