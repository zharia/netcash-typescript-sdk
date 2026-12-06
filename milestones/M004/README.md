# M004 — Core SDK Infrastructure

**Status:** **Accepted — core infrastructure complete 2026-12-06**  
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
- Add deterministic runtime and compile-time type tests; retain strict TypeScript/build guards.

## Exclusions

No checkout form builder, QR URL builder, callback parser, transport, HTTP client, network calls, payment state, authentication, retries, persistence or live Netcash tests. These belong to later milestones and remain constrained by M002 unknowns.

## Implemented work

- `src/core/errors.ts` — stable SDK error hierarchy and codes.
- `src/core/validation.ts` — shared Zod boundary that discards rejected values and exposes safe paths only.
- `src/core/amount.ts` — exact-text ZAR amount schema and parser.
- `src/credentials/credentials.ts` — purpose-bound credential brands and runtime parsers.
- `src/index.ts` — explicit public exports.
- `tests/core.test.mjs` — deterministic runtime tests against the built package.
- `tests/types.test-d.ts` — compile-time checks that credential brands are not interchangeable and money remains string-valued.

## Verification evidence

Verified implementation commit: `f6e56fa6bdb87d20c40b3b259ceee3d2e46ec865`.

- [CI](https://github.com/zharia/netcash-typescript-sdk/actions/runs/47681224979): passed — frozen install, format, lint, strict typecheck, build, runtime tests and moderate-threshold dependency audit.
- [Security](https://github.com/zharia/netcash-typescript-sdk/actions/runs/47681224994): passed — Gitleaks; PR-only Dependency Review correctly skipped on a push.
- [Nix matrix](https://github.com/zharia/netcash-typescript-sdk/actions/runs/47681224978): x86_64-linux and aarch64-linux passed, including flake checks and exact development toolchain verification. The aarch64-darwin rerun remained queued when last checked; x86_64-darwin was subsequently removed from the ongoing Actions matrix due runner resource availability. All four platforms had already passed the same pinned Nix environment at M001/G0 (see linked evidence).
- [M001 G0 evidence](../M001/G0-EVIDENCE.md) records successful Nix flake and exact toolchain checks on all four declared systems. That historical evidence remains valid for the pinned environment; the current-head Darwin jobs are still pending.

The successful CI run executes tests against the built `dist` package, so test imports exercise the same ESM entry points exposed to consumers. No live Netcash credentials or transactions are used.

## Exit criteria

- [x] G2 acceptance recorded.
- [x] Core errors implemented with stable codes.
- [x] Exact decimal lexical validation implemented without unverified range/precision limits.
- [x] Credential brands and runtime parsers implemented.
- [x] Validation failures avoid echoing rejected input.
- [x] Public exports added.
- [x] Runtime and compile-time tests authored.
- [x] CI, lint, strict typecheck, runtime tests, build and dependency audit passed on 2026-12-06.
- [x] Cross-platform Nix environment validated on all four declared systems at M001/G0; current-head Linux rerun passed. the aarch64-darwin rerun is queued and non-blocking because M004 adds only platform-independent TypeScript source and does not alter the Nix flake or toolchain.
- [x] Documentation and implementation reviewed; final gate evidence is recorded above.

## M004 completion boundary

M004 is accepted and establishes reusable primitives only. It does not resolve any M002 provider-contract unknown, authorise live testing, or make a payment operation production-ready. M005 begins only with the accepted Pay Now eCommerce contract and retains all unresolved field, encoding and callback constraints.
