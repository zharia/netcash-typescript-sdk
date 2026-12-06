# M003 — Ontology and Public API Design

**Status:** Design package prepared for G2 review  
**Dependency:** M002 G1 accepted 2026-12-06  
**Scope authorisation:** M003 design only

## Objective

Turn the accepted M002 research into a coherent Netcash-specific domain ontology, source layout and public TypeScript API without inventing provider behaviour or widening P0.

## Design outputs

- [Domain ontology v0.3](../../docs/ontology/netcash-domain-model.md)
- [Architecture overview](../../docs/architecture/overview.md)
- [Public API proposal](../../docs/architecture/public-api.md)
- [M002 wire contracts](../../contracts/README.md)
- [Known limitations](../../docs/api/known-limitations.md)

## Proposed API boundaries

1. Pure hosted-checkout form builder; no network submission.
2. Pure Scan to Pay URL builder; no QR image rendering.
3. Duplicate-preserving, unauthenticated form-urlencoded notification parser.
4. Exact decimal-string money input; no floating-point values or implicit rounding.
5. Distinct credential types for Pay Now service key, SVK and Merchant Token.
6. No generic provider abstraction, transport client, persistence, payment state machine or additional Netcash services.

The detailed signatures, validation semantics, error model, source layout and unresolved contract decisions are in [public-api.md](../../docs/architecture/public-api.md).

## Gate position

The design package is prepared for G2. No implementation has been started. The G2 review record is maintained in [G2-REVIEW.md](G2-REVIEW.md). On completion of design review, implementation planning can proceed under M004 while unresolved provider-contract blockers remain explicit.
