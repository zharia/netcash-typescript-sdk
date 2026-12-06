# M003 G2 — Architecture and Public API Review

**Gate:** G2 — Architecture and public API  
**Status:** **ACCEPTED — owner decision 2026-12-06**

## Decision

The project owner directed: **“Close G2 and continue with M004.”** This is recorded as acceptance of the M003 architecture and public API design for implementation.

## Accepted constraints

- Keep HTML form POST, QR URL construction and form-urlencoded notification parsing distinct.
- Operations are pure transformations without implicit network, browser, persistence or payment-state side effects.
- Money is exact decimal text; floating point and silent rounding are excluded.
- Credential roles are distinct and runtime validation is required.
- Notification parsing preserves duplicate and unknown fields and makes no authenticity claim.
- Unknown method/status values remain raw.
- P0 excludes tokenisation, refunds, subscriptions, payment requests, RequestTrace lookup and NIWS.
- M1/M2 casing, Budget semantics, optional flags, amount grammar, QR constraints and callback authenticity/replay/acknowledgement remain unresolved.

## Evidence

- [Domain ontology](../../docs/ontology/netcash-domain-model.md)
- [Architecture overview](../../docs/architecture/overview.md)
- [Public API proposal](../../docs/architecture/public-api.md)
- [M002 research acceptance](../M002/G1-REVIEW.md)
- [Known provider limitations](../../docs/api/known-limitations.md)
- [Security requirements](../../docs/security/README.md)
- [Quality gates](../../docs/quality/README.md)

## Gate checklist

- [x] M002 G1 accepted.
- [x] Domain ontology incorporates research evidence.
- [x] Source-level architecture documented.
- [x] Public API signatures and behaviour documented.
- [x] Security boundaries and non-goals documented.
- [x] Provider unknowns remain linked to the NCQ register.
- [x] Owner authorised implementation progression on 2026-12-06.

**Disposition:** G2 closed and M004 authorised. This does not authorise live testing or claim production readiness.
