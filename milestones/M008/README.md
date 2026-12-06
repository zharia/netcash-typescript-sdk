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

The highest-value future candidate is Netcash Statement reconciliation, which should receive a separate design and owner-approval gate. Payment Requests/CreateInvoice and refunds are deferred. Subscriptions and tokenisation/Vault remain deferred due lifecycle, testability and security concerns. Other NIWS product families are outside this SDK's current domain.

## Deliverables

- [Additional services assessment](../../docs/api/additional-services-assessment.md)
- [G3 review](G3-REVIEW.md)
- [Source register](../../docs/api/source-register.md)
- [Coverage matrix](../../docs/api/coverage-matrix.md)
- [Known limitations](../../docs/api/known-limitations.md)
- [Technical debt](../../TECHNICAL_DEBT.md)

## Acceptance boundary

M008 accepts research and prioritisation only. It authorises no new payment-service implementation. Any NIWS expansion requires explicit owner approval, protocol-specific SOAP/NIF design, contract evidence and test-mode verification.
