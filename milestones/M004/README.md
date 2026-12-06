# M004 — Core SDK Infrastructure

**Status:** Implementation complete; cross-platform verification in progress  
**Authorisation:** M003 G2 accepted by owner on 2026-12-06  
**Branch:** development

## Objective

Establish the smallest reusable core required by P0: safe typed errors, exact monetary representation, purpose-bound credentials, shared validation, explicit package exports and deterministic tests.

## Scope

- Implement the SDK error hierarchy.
- Implement conservative decimal-string ZAR validation without provider precision/range assumptions or normalisation.
- Implement distinct Pay Now service key, Software Vendor Key and Merchant Token types and runtime parsers.
- Ensure validation errors expose field paths but never rejected values or raw payloads.
- Export primitives explicitly from the package root.
- Add deterministic unit tests and retain strict TypeScript/build guards.

## Exclusions

No checkout form builder, QR URL builder, callback parser, transport, HTTP client, network calls, payment state, authentication, retries, persistence or live Netcash tests. These belong to later milestones and remain constrained by M002 unknowns.

## Implemented work

- src/core/errors.ts — safe SDK error hierarchy.
- src/core/validation.ts — shared Zod boundary that discards rejected values.
- src/core/amount.ts — exact-text ZAR amount schema and parser.
- src/credentials/credentials.ts — purpose-bound credential brands and parsers.
- src/index.ts — explicit public exports.
- tests/core.test.mjs — deterministic runtime tests against the built package.

## Verification

CI must establish that the pinned Node 24 runtime can execute .ts test imports with built-in type stripping. If not, adjust test/build workflow without weakening TypeScript checks.

## Exit criteria

- [x] G2 acceptance recorded.
- [x] Core errors implemented.
- [x] Exact decimal lexical validation implemented without unverified range/precision limits.
- [x] Credential brands and runtime parsers implemented.
- [x] Validation failures avoid echoing rejected input.
- [x] Public exports added.
- [x] Unit tests authored.
- [ ] CI, lint, strict typecheck, tests and build pass.
- [ ] Cross-platform Nix workflow complete.
- [ ] Documentation and acceptance evidence reviewed.
