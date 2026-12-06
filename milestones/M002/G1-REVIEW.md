# M002 G1 — Research Evidence and Owner Decision

**Gate:** G1 — Netcash API research and contract discovery  
**Status:** **Accepted — owner approval received 2026-12-06**  
**Accepted:** 2026-12-06

## Decision

**Accepted.** The owner accepted the completed M002 work and authorised progression to M003 ontology and public API design.

Acceptance confirms that the documentation-backed discovery package is sufficient to proceed with design. It does not convert draft contracts into verified wire specifications and does not authorise live transactions or production payment operations.

## Evidence package

- Pay Now eCommerce wire contract: [contracts/pay-now-ecommerce.md](../../contracts/pay-now-ecommerce.md)
- Scan to Pay / QR wire contract: [contracts/scan-to-pay.md](../../contracts/scan-to-pay.md)
- Notify and lifecycle contract: [contracts/notification-lifecycle.md](../../contracts/notification-lifecycle.md)
- Synthetic fixtures: [contracts/fixtures/](../../contracts/fixtures/README.md)
- Official source register: [docs/api/source-register.md](../../docs/api/source-register.md)
- Capability coverage: [docs/api/coverage-matrix.md](../../docs/api/coverage-matrix.md)
- Provider unknowns: [docs/api/known-limitations.md](../../docs/api/known-limitations.md)
- Ontology: [docs/ontology/netcash-domain-model.md](../../docs/ontology/netcash-domain-model.md)
- Sprint evidence: [M002-S001](../sprints/M002-S001.md), [M002-S002](../sprints/M002-S002.md)

## Acceptance criteria

- [x] Official documentation sources for Pay Now, QR, Notify and NetConnector registered and reviewed.
- [x] Hosted eCommerce form protocol, endpoint, fields and documented constraints captured.
- [x] Dynamic QR endpoint, parameters and credential roles captured.
- [x] Accept, Decline, Redirect and Notify lifecycle semantics compared.
- [x] Contradictory documentation and missing constraints recorded rather than guessed.
- [x] Test Mode and live-only service limitations documented.
- [x] Synthetic fixtures added; no real credentials or customer data.
- [x] Coverage and ontology records updated.
- [x] No endpoint implementation introduced.
- [x] Owner acceptance and M003 design authorisation recorded.

## Residual risks — remain open

1. Callback authenticity/signature, replay protection, acknowledgement and retry schedule are unspecified in reviewed public documentation. Critical blocker to production callback trust or financial state transition.
2. Method-code catalogues disagree. Preserve raw values; do not publish a closed enum.
3. eCommerce field casing, Budget values and optionality conflict between provider tables and examples.
4. Amount formatting/range/rounding and accepted character sets are incompletely specified.
5. QR amount/reference constraints, URL encoding and callback schema/configuration require confirmation.
6. No sandbox or live transaction was executed. Fixtures are synthetic examples, not provider responses.
7. RequestTrace lookup authentication, complete schema, errors and operational guarantees are not established.

## Decision boundary

M003 ontology and public API design is authorised. Design must preserve unknown provider values and must not invent authentication, idempotency, retry or settlement guarantees. Production callback trust, payment-state transitions and live tests remain blocked wherever unresolved items affect correctness or security. Any live test requires separate explicit approval and an isolated test account.

## Owner decision record

- **Decision:** Accepted
- **Date:** 2026-12-06
- **Owner rationale:** Owner accepted completed M002 work and directed continuation.
- **Authorised scope:** M003 ontology and public API design.
- **Carried-forward blockers:** NCQ-001–NCQ-017 and NCQ-020–NCQ-022 remain as recorded in the [limitations register](../../docs/api/known-limitations.md). NCQ-018 and NCQ-019 remain documented operational constraints.
