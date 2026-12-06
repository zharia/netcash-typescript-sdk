# M008 G3 — Additional Services Assessment Review

**Status:** **Assessment accepted — G3 passed 2026-12-06**
**Scope:** Research only; no service expansion authorised.

## Outcome

The official Netcash service catalogue and detailed pages were reviewed for payment requests, refunds, subscriptions, tokenisation/Vault, statements/reconciliation, RequestTrace lookup and adjacent NIWS product families.

The current P0 scope remains unchanged: Pay Now eCommerce card/Instant EFT, dynamic Scan to Pay QR and syntax-only notification parsing.

## Findings

1. Statement reconciliation may be useful as a separate accounting capability, but is explicitly out of scope for this SDK. It is retained in the assessment only as potential future work, with no active implementation plan or commitment.
2. Payment Requests / CreateInvoice are excluded: SOAP, XML/XSD, NIF batching, polling and distinct invoice semantics.
3. Refunds are excluded: manual authorisation, rail ambiguity, duplicate/retry risk; request acceptance is not refund settlement.
4. Subscriptions are excluded: separate recurring lifecycle and conflicting Test Mode guidance.
5. Tokenisation/Vault is excluded: incomplete request/response/token lifecycle and PCI scope.
6. RequestTrace lookup is excluded: authentication, schema stability and reliability remain open.
7. Other NIWS product families are excluded: debit orders, DebiCheck, outbound payments, AVS and risk services are separate domains.

## Architecture conclusion

NIWS is a distinct WCF SOAP protocol family. NIWS_NIF adds tab-delimited file upload, file tokens, polling and postback. It is not part of this SDK's current architecture. Any future consideration requires an explicit scope decision and protocol-specific design.

## Evidence

- [Additional services assessment](../../docs/api/additional-services-assessment.md)
- [Updated source register](../../docs/api/source-register.md)
- [Updated coverage matrix](../../docs/api/coverage-matrix.md)
- [Known limitations](../../docs/api/known-limitations.md)
- [Technical debt register](../../TECHNICAL_DEBT.md)

## Gate checklist

- [x] Candidate services assessed against business value, protocol, credentials, lifecycle, security and testability.
- [x] Official source register expanded.
- [x] Include/defer/reject recommendation recorded per candidate.
- [x] Known limitations and technical debt updated.
- [x] No unapproved implementation scope introduced.
- [x] Documentation-only scope reviewed; implementation CI/security evidence is tracked separately on the current branch.

## Acceptance boundary

G3 accepts research only. It does not approve implementation of Statement reconciliation, refunds, payment requests, subscriptions, tokenisation or any other NIWS service. Such expansion requires a new explicit scope decision and a separate design gate.
