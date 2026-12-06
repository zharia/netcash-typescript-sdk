# Additional Netcash Services — Assessment

**Evidence snapshot:** 2026-12-06  
**Assessment status:** Complete — M008 G3 passed  
**Implementation status:** No additional service implementation authorised  
**Scope baseline:** P0 remains Pay Now eCommerce card/Instant EFT and dynamic Scan to Pay QR.

## Executive disposition

The Netcash catalogue contains useful extensions, but most require a distinct NIWS/WCF SOAP integration layer, asynchronous NIF file handling, new credential roles, or materially higher financial/security obligations. They are not low-cost additions to the current pure builders.

The strongest future candidate is **Netcash Statement reconciliation**. It provides the authoritative daily ledger across Netcash transaction types and complements Pay Now notifications, which remain unauthenticated in this SDK. Payment requests and refunds are useful but should remain separate future modules. Subscriptions and card tokenisation should be deferred until material contract/testing and security questions are resolved.

## Protocol architecture finding

Netcash's Programmers Guide describes its web services as WCF SOAP-based. NIWS_NIF is the asynchronous file-oriented entry point: requests use tab-delimited NIF, return a file token, and require polling or postback to retrieve results. Synchronous services return in-call responses but are generally single-item operations. Service keys are service-specific and authenticate the calling system.

This is a separate protocol family from the current Pay Now browser form POST and dynamic QR URL builders. It should not be smuggled into the existing pure API or represented by a generic JSON transport. Any future NIWS support needs a protocol-specific SOAP client, explicit XML/SOAP handling, and a separately reviewed asynchronous NIF workflow.

Sources: [Netcash Programmers Guide](https://api.netcash.co.za/netcash-programmers-guide-v2/), [Web Service Methods](https://api.netcash.co.za/ws-methods/).

## Candidate assessment

### 1. Statement reconciliation

**Disposition: Recommend as the next separately approved extension; highest priority.**

Netcash describes its Statement as the comprehensive reconciliation source for all Netcash transactions. The Full Daily Statement is a tab-delimited file, available from 08:30 for the previous calendar day. Netcash recommends requesting and storing it daily. Interim Statements are available every 15 minutes for the current date and are intended for operational monitoring of non-real-time flows; the Full Daily Statement remains the source for reconciliation and open-item allocation.

Documented methods include RequestMerchantStatement(AccountServiceKey, FromActionDate), RetrieveMerchantStatement(AccountServiceKey, PollingId), RequestInterimMerchantStatement(AccountServiceKey) and RetrieveInterimMerchantStatement(AccountServiceKey, PollingId).

Value:
- Provides ledger evidence beyond browser returns and unverified Notify payloads.
- Supports cashbook/debtor reconciliation and payment allocation.
- Covers transaction types beyond this SDK's current Pay Now initiation scope.

Costs and risks:
- Requires Account Service Key, not Pay Now Service Key.
- Requires NIWS_NIF SOAP integration and file-token polling.
- Statement is tab-delimited and needs a strict, lossless parser.
- Transaction type codes, sign conventions, fees, settlement dates and reversal/refund relationships need a separate schema and reconciliation model.
- Interim data is operational, not a replacement for daily reconciliation.

Recommendation: promote to a future statement-reconciliation module after explicit owner approval and a dedicated contract-discovery/design gate. Do not add it to M004 core or pretend the current notification parser is a ledger.

Source: [Netcash Statement](https://api.netcash.co.za/standard-integration/netcash-statement/).

### 2. Payment Requests / CreateInvoice

**Disposition: Defer; medium-high business value, material protocol expansion.**

Pay Now Billing documents single-item CreateInvoice through PayNow.svc and batch invoice creation through NIWS_NIF. CreateInvoice returns XML conforming to a published XSD. Batch upload returns a file token, followed by a load report and a separate invoice retrieval call. Payment requests can trigger SMS/email delivery; IgnoreAmount can create a reusable variable-amount request and resubmission can resend with updated amount and extra fields.

Costs and risks:
- Adds SOAP and XML/XSD contracts, plus NIF file construction and asynchronous polling for batch mode.
- Requires a distinct invoice/payment-request lifecycle, including non-unique-reference errors and account activation.
- SMS/email delivery introduces personal data and delivery-state expectations.
- Reusable IgnoreAmount requests have different semantics from once-off invoices.
- Token/subscription options appear in the same input surface and must remain excluded unless separately approved.

Recommendation: defer to a distinct module. A future single-item CreateInvoice subset may be useful, but it must be designed against the XSD and verified sandbox responses. Do not conflate invoice creation with completed payment.

Source: [Pay Now Billing](https://api.netcash.co.za/inbound-payments/pay-now/billing/).

### 3. Refunds

**Disposition: Defer; useful, but not an unattended refund API.**

The Single Line Credit Card Refund page documents RequestCreditCardRefund on PayNow.svc. Inputs include the Pay Now Service Key, original Netcash transaction ID and decimal refund amount. Partial refunds are allowed but cannot exceed the original statement transaction. A successful request is displayed in the merchant frontend and must be manually authorised before processing. Error 330 indicates a duplicate refund request.

The batch refund page uses NIWS_NIF and a CreditCardRefund NIF instruction. Each record identifies the original statement transaction ID and refund amount in cents. Batch submission is asynchronous, needs a load report, and all refunds require manual merchant authorisation.

Scope discrepancy: the refund pages describe credit-card transactions, while the April 2026 Netcash newsletter says updated single and batch refund APIs support credit/debit cards, subscription transactions, Ozow and Payflex. The detailed method pages reviewed do not yet expose a complete, consistent rail matrix.

Costs and risks:
- Refund request acceptance is not proof of refund execution or settlement.
- Manual authorisation remains a required human control.
- Single-line amount uses a comma as the Rand/Cents separator; batch amount uses cents. These are distinct wire encodings.
- Duplicate semantics and retry safety need careful handling.
- Batch NIF, polling and load-report parsing are additional surface area.
- Rail coverage is inconsistent across official pages.

Recommendation: defer until Netcash confirms current supported rails, duplicate/idempotency behaviour, authorisation outcomes and final refund evidence. If implemented later, model refund request, merchant authorisation and settled refund as distinct lifecycle states.

Sources: [Single Line Refund](https://api.netcash.co.za/inbound-payments/pay-now/card-single-line-refund/), [Batch Refund](https://api.netcash.co.za/inbound-payments/pay-now/payment-refunds/), [April 2026 Netcash API Update](https://api.netcash.co.za/april-newsletter-2026/).

### 4. Subscription billing and management

**Disposition: Defer; high lifecycle and test-evidence risk.**

Netcash documents subscription parameters in Pay Now Billing/eCommerce, including token request, subscription indicator, cycle, frequency, start date and recurring amount. UpdateSubscriptions accepts the original invoice reference, cycle count, frequency, start date, recurring amount and Active flag. DeleteSubscription is listed in the Pay Now service catalogue.

A material source conflict remains:
- The current Pay Now eCommerce page lists card subscriptions as live-only in Test Mode.
- Netcash's April 2026 newsletter says subscription transactions can now be fully tested while accounts are in Test Mode.

The documentation also notes that subscriptions are card-only in the relevant Pay Now flow and that expired cards can cause Netcash to cease recurring collections. A complete lifecycle contract for retries, failed collections, suspension, cancellation, card replacement, notification semantics and final settlement was not established.

Recommendation: defer until Netcash clarifies the Test Mode discrepancy and supplies a complete subscription lifecycle, failure and notification contract. Subscription management should not be bolted onto the P0 checkout builder.

Sources: [Pay Now Billing](https://api.netcash.co.za/inbound-payments/pay-now/billing/), [Subscription Update Service](https://api.netcash.co.za/inbound-payments/pay-now/subscription-update-service/), [Pay Now eCommerce](https://api.netcash.co.za/inbound-payments/pay-now/pay-now-ecommerce/), [April 2026 Netcash API Update](https://api.netcash.co.za/april-newsletter-2026/).

### 5. Card tokenisation / Vault

**Disposition: Defer outside P0; elevated security and compliance boundary.**

The Netcash service catalogue lists a Tokenisation GUI integration and a CCE AddCard Vault web service described as secure credit-card storage under PCI DSS. The public method catalogue alone does not provide enough detail to design the complete credential, browser handoff, token lifecycle, cardholder-data exposure, deletion and failure contracts.

Recommendation: do not implement raw-card handling or a Vault client as an incidental SDK feature. Revisit only with complete authoritative documentation, an explicit PCI scope assessment, a defined hosted-vs-direct card-entry model, and owner-approved design. Prefer a hosted/tokenisation GUI integration if it demonstrably keeps cardholder data outside the SDK's application boundary.

Source: [Web Service Methods](https://api.netcash.co.za/ws-methods/).

### 6. RequestTrace transaction lookup

**Disposition: Defer as a small, separately specified diagnostic/reconciliation helper.**

TOC TEST documents a RequestTrace GET endpoint returning JSON with RequestTrace, Amount, TransactionAccepted, Reference and Reason. Authentication, schema stability, error behaviour, retention, rate limits and guarantees remain unspecified in NCQ-020. It is not a substitute for callback authenticity or the Full Daily Statement.

Source: [Pay Now TOC TEST](https://api.netcash.co.za/inbound-payments/pay-now/toctest/).

### 7. Other NIWS product families

**Disposition: Exclude from this SDK's current roadmap.**

Debit orders, DebiCheck, outbound salary/creditor payments, AVS, account administration and risk services are distinct financial domains with their own credentials, mandates, regulatory and operational models. They should be separate integrations or projects, not a broadening of this Pay Now SDK.

Sources: [Inbound Payments](https://api.netcash.co.za/inbound-payments/), [Standard Integration](https://api.netcash.co.za/standard-integration/), [Web Service Methods](https://api.netcash.co.za/ws-methods/).

## Prioritised recommendation

| Priority | Candidate | Recommendation | Reason |
|---|---|---|---|
| 1 | Statement reconciliation | Promote for separate design/approval | Authoritative ledger; strengthens payment accounting |
| 2 | Payment Requests / CreateInvoice | Defer | Valuable but SOAP/XML/NIF and invoice lifecycle |
| 3 | Refunds | Defer | Manual authorisation, rail ambiguity, duplicate/retry risk |
| 4 | Subscriptions | Defer | Complex lifecycle and conflicting test-mode guidance |
| 5 | RequestTrace lookup | Defer | Small surface but incomplete trust/contract details |
| 6 | Tokenisation / Vault | Defer outside P0 | PCI/security boundary and incomplete public contract |
| 7 | Other NIWS domains | Reject for this SDK | Different product and domain scope |

## Gate outcome

M008 assessment is complete. It recommends keeping the current P0 scope unchanged and promoting Statement reconciliation as the next candidate for a separately approved design milestone. No new payment service implementation is authorised by this assessment.

Before any NIWS implementation, establish a protocol-specific SOAP boundary, safe credential storage, explicit XML/NIF schemas, asynchronous polling semantics, and test-mode evidence. Do not create a generic HTTP/JSON abstraction to disguise protocol differences.
