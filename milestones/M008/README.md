# M008 — Additional Services Assessment

**Status:** **Accepted — assessment G3 passed 2026-12-06**
**Prerequisites:** M002 G1 through M007 G3 accepted
**Branch:** development

## Objective

Assess whether additional Netcash service families offer sufficient business value to justify their contract, implementation, security and operational complexity.

## Outcome

The assessment is complete. Current P0 remains unchanged:
- Pay Now eCommerce card and Instant EFT.
- Dynamic Scan to Pay QR.
- Notification syntax parsing only.

Statement reconciliation was identified as potentially valuable, but is **out of scope for this SDK** and recorded only as potential future work. It is not an active roadmap item or implementation commitment. Payment Requests/CreateInvoice, refunds, subscriptions, tokenisation/Vault, RequestTrace and other NIWS product families are also outside the present scope.

## Deliverables

- [Additional services assessment](../../docs/api/additional-services-assessment.md)
- [G3 review](G3-REVIEW.md)
- [Source register](../../docs/api/source-register.md)
- [Coverage matrix](../../docs/api/coverage-matrix.md)
- [Known limitations](../../docs/api/known-limitations.md)
- [Technical debt](../../TECHNICAL_DEBT.md)

## Acceptance boundary

M008 accepts research only. It authorises no new payment-service implementation. Any future scope change requires an explicit owner decision and separate architecture/design gate. NIWS SOAP/NIF work is not implicitly included.
