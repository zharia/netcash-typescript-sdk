# M003 — Ontology and Public API Design

**Status:** Design package complete; G2 review prepared  
**Dependency:** M002 G1 accepted 2026-12-06  
**Scope authorisation:** M003 design

## Objective

Turn the accepted M002 research into a coherent Netcash-specific domain ontology, source layout and public TypeScript API without inventing provider behaviour or widening P0.

## Design outputs

- [Domain ontology v0.3](../../docs/ontology/netcash-domain-model.md)
- [Architecture overview](../../docs/architecture/overview.md)
- [Public API proposal](../../docs/architecture/public-api.md)
- [Proposed ADR-0001](../../docs/architecture/adr/0001-pure-protocol-specific-api.md)
- [M002 wire contracts](../../contracts/README.md)
- [Known limitations](../../docs/api/known-limitations.md)

## Proposed API boundaries

1. Pure hosted-checkout form builder; no network submission.
2. Pure Scan to Pay URL builder; no QR image rendering.
3. Duplicate-preserving, unauthenticated form-urlencoded notification parser.
4. Exact decimal-string money input; no floating-point values or implicit rounding.
5. Distinct credential types for Pay Now service key, SVK and Merchant Token.
6. No generic provider abstraction, transport client, persistence, payment state machine or additional Netcash services.

The detailed validation semantics, error model, source layout and unresolved contract decisions are in [public-api.md](../../docs/architecture/public-api.md).

## Verification performed

- Compared the proposed operations against the three M002 protocol contracts.
- Cross-checked security constraints against the security requirements and callback limitations.
- Confirmed that no proposed operation claims to submit payments, authenticate callbacks or settle funds.
- Confirmed that credential purpose, amount representation, unknown method values and duplicate form keys have explicit treatment.
- Added repository navigation links and milestone evidence.

## Gate position

The design package is complete and ready for G2 decision. No implementation has been started. The G2 review record is maintained in [G2-REVIEW.md](G2-REVIEW.md). M004 implementation planning follows G2 acceptance; the provider-contract unknowns remain explicit and continue to constrain feature implementation.
