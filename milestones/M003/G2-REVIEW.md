# M003 G2 — Architecture and Public API Review

**Gate:** G2 — Ontology, architecture and public API  
**Status:** Prepared for owner decision  
**Dependency:** M002 G1 accepted  
**Prepared:** 2026-12-06

## Review objective

Confirm that the Netcash-specific domain model, package boundaries and proposed public API are coherent and sufficiently constrained to begin M004 core infrastructure planning and subsequent P0 implementation.

## Evidence

- [Domain ontology](../../docs/ontology/netcash-domain-model.md)
- [Architecture overview](../../docs/architecture/overview.md)
- [Public API proposal](../../docs/architecture/public-api.md)
- [M002 research acceptance](../M002/G1-REVIEW.md)
- [Known provider limitations](../../docs/api/known-limitations.md)
- [Security requirements](../../docs/security/README.md)
- [Quality gates](../../docs/quality/README.md)

## Design assessment

- Protocols remain distinct: HTML form POST, QR URL construction and form-urlencoded notification parsing.
- Operations are pure data transformations; no implicit network, browser, persistence or payment-state side effects.
- Money is represented as exact decimal text; floating-point and silent rounding are excluded.
- Credential roles are distinct and runtime validation is required.
- Notification parser preserves duplicate and unknown fields and makes no authenticity claim.
- Unknown method/status values remain raw.
- P0 excludes tokenisation, refunds, subscriptions, payment requests, RequestTrace lookup and NIWS.
- Open contract limitations remain visible and linked to the relevant public API decisions.

## Residual implementation constraints

M1/M2 field casing, Budget semantics, optional field flags, amount grammar, QR constraints and callback authenticity/replay/acknowledgement remain unresolved. These must be isolated and must not be represented as provider guarantees.

## G2 acceptance criteria

- [x] M002 G1 accepted.
- [x] Domain ontology updated to incorporate research evidence.
- [x] Proposed source-level architecture documented.
- [x] Public API signatures and behaviour documented.
- [x] Security boundaries and non-goals documented.
- [x] Unresolved provider questions linked to NCQ register.
- [ ] Owner G2 decision recorded.

## Recommendation

Accept the design for M004 planning, subject to preserving the listed constraints. This gate does not authorise live testing or claim production readiness.

## Owner decision

**Pending.** The design package is ready for review. Do not infer owner acceptance from agent-authored recommendation.
