# M002 G1 — Research Evidence and Owner Decision

**Gate:** G1 — Netcash API research and contract discovery  
**Status:** Awaiting owner decision  
**Prepared:** 2026-12-06  
**Precondition:** M001 G0 accepted

## Decision sought

Determine whether the documentation-backed discovery is sufficient to proceed to M003 ontology and public API design, with unresolved provider questions explicitly carried forward.

This gate does **not** authorise endpoint implementation, live transactions, production use or closure of the listed unknowns.

## Evidence package

| Evidence | Repository record |
|---|---|
| Pay Now eCommerce wire contract | [contracts/pay-now-ecommerce.md](../../contracts/pay-now-ecommerce.md) |
| Scan to Pay / QR wire contract | [contracts/scan-to-pay.md](../../contracts/scan-to-pay.md) |
| Notify and lifecycle contract | [contracts/notification-lifecycle.md](../../contracts/notification-lifecycle.md) |
| Synthetic request/callback fixtures | [contracts/fixtures/](../../contracts/fixtures/README.md) |
| Official source register | [docs/api/source-register.md](../../docs/api/source-register.md) |
| Capability coverage | [docs/api/coverage-matrix.md](../../docs/api/coverage-matrix.md) |
| Provider unknowns and blockers | [docs/api/known-limitations.md](../../docs/api/known-limitations.md) |
| Ontology amendments | [docs/ontology/netcash-domain-model.md](../../docs/ontology/netcash-domain-model.md) |
| Sprint completion records | [M002-S001](../sprints/M002-S001.md), [M002-S002](../sprints/M002-S002.md) |

## Acceptance criteria

- [x] Official documentation sources for Pay Now, QR, Notify and NetConnector were registered and reviewed.
- [x] Hosted eCommerce form protocol, endpoint, fields and documented constraints were captured.
- [x] Dynamic QR endpoint, parameters and credential roles were captured.
- [x] Accept, Decline, Redirect and Notify lifecycle semantics were compared.
- [x] Contradictory documentation and missing constraints were recorded rather than guessed.
- [x] Test Mode and live-only service limitations were documented.
- [x] Synthetic fixtures were added and contain no real credentials or customer data.
- [x] Coverage and ontology records were updated.
- [x] No endpoint implementation was introduced.
- [ ] Owner decision recorded below.

## Residual risks — remain open

1. Callback authenticity/signature, replay protection, acknowledgement and retry schedule are unspecified in reviewed public documentation. This is a critical blocker to any production callback trust or financial state transition.
2. Method-code catalogues disagree. Preserve raw values; do not publish a closed enum yet.
3. eCommerce field casing, Budget values and optionality conflict between provider tables and examples.
4. Amount formatting/range/rounding and accepted character sets are incompletely specified.
5. QR amount/reference constraints, URL encoding and callback schema/configuration require confirmation.
6. No sandbox or live transaction was executed. Fixtures are synthetic contract-shape examples, not provider responses.
7. RequestTrace lookup is a candidate only; authentication, complete schema, errors and operational guarantees are not established.

## Decision boundary

An acceptance may authorise **M003 design only**. The M003 design must preserve unknown provider values and must not invent authentication, idempotency, retry or settlement guarantees. Production implementation remains blocked wherever the unresolved items affect correctness or security. Any live test requires a separate, explicit approval and an isolated test account.

## Owner decision

**Pending.** No owner approval has been inferred.

When decided, replace this section with:
- Decision: Accepted / Changes required
- Date:
- Owner rationale:
- Conditions and carried-forward blockers:
