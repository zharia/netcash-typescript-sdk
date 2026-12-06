# M008 G3 — Additional Services Assessment Review

**Status:** **Assessment accepted — G3 passed 2026-12-06**
**Scope:** Research and prioritisation only; no service expansion authorised.

## Outcome

The official Netcash service catalogue and detailed pages were reviewed for payment requests, refunds, subscriptions, tokenisation/Vault, statements/reconciliation, RequestTrace lookup and adjacent NIWS product families.

The current P0 scope remains unchanged: Pay Now eCommerce card/Instant EFT, dynamic Scan to Pay QR and syntax-only notification parsing.

## Findings

1. **Statement reconciliation — highest-priority future candidate.** Netcash identifies the Full Daily Statement as its comprehensive reconciliation source for all transactions. It is tab-delimited, available from 08:30 for the prior calendar day and requires Account Service Key plus NIWS_NIF request/retrieval. Interim statements are operational monitoring, not the canonical daily reconciliation record.
2. **Payment Requests / CreateInvoice — defer.** Valuable invoicing and SMS/email workflow, but introduces SOAP, XML/XSD, NIF batching, polling and distinct invoice semantics.
3. **Refunds — defer.** Both single and batch methods require manual merchant authorisation. Detailed refund pages and the April 2026 newsletter differ on supported payment rails. Request acceptance is not refund settlement.
4. **Subscriptions — defer.** Separate recurring lifecycle; current eCommerce documentation says card subscriptions are live-only in Test Mode, while the April 2026 newsletter says subscription transactions can be fully tested in Test Mode.
5. **Tokenisation/Vault — defer outside P0.** Catalogue lists a tokenisation GUI and CCE AddCard, but complete request/response/token lifecycle and PCI scope have not been established.
6. **RequestTrace lookup — defer.** Documented GET/JSON response exists, but authentication, schema stability and reliability remain open.
7. **Other NIWS product families — exclude.** Debit orders, DebiCheck, outbound payments, AVS and risk services are separate domains.

## Architecture conclusion

NIWS is a distinct WCF SOAP protocol family. NIWS_NIF adds tab-delimited file upload, file tokens, polling and postback. It must not be hidden behind a generic JSON transport or folded into the pure P0 builders. Any future NIWS module requires protocol-specific SOAP/XML handling and an explicit NIF lifecycle design.

## Evidence

- [Additional services assessment](../../docs/api/additional-services-assessment.md)
- [Updated source register](../../docs/api/source-register.md)
- [Updated coverage matrix](../../docs/api/coverage-matrix.md)
- [Known limitations](../../docs/api/known-limitations.md)
- [Technical debt register](../../TECHNICAL_DEBT.md)

Official sources:
- [Netcash Programmers Guide](https://api.netcash.co.za/netcash-programmers-guide-v2/)
- [Web Service Methods](https://api.netcash.co.za/ws-methods/)
- [Netcash Statement](https://api.netcash.co.za/standard-integration/netcash-statement/)
- [Pay Now Billing](https://api.netcash.co.za/inbound-payments/pay-now/billing/)
- [Single Line Refund](https://api.netcash.co.za/inbound-payments/pay-now/card-single-line-refund/)
- [Batch Refund](https://api.netcash.co.za/inbound-payments/pay-now/payment-refunds/)
- [Subscription Update Service](https://api.netcash.co.za/inbound-payments/pay-now/subscription-update-service/)
- [April 2026 API Update](https://api.netcash.co.za/april-newsletter-2026/)

## Gate checklist

- [x] Candidate services assessed against business value, protocol, credentials, lifecycle, security and testability.
- [x] Official source register expanded.
- [x] Include/defer/reject recommendation recorded per candidate.
- [x] Known limitations and technical debt updated.
- [x] No unapproved implementation scope introduced.
- [x] Documentation-only scope reviewed; implementation CI/security evidence is tracked separately on the current branch.

## Acceptance boundary

G3 accepts the assessment and prioritisation. It does not approve implementation of Statement reconciliation, refunds, payment requests, subscriptions, tokenisation or any other NIWS service. Such expansion requires explicit owner approval and a separate design gate.
