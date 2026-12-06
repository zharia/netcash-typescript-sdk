# Pay Now Notifications and Lifecycle Contract

**Status:** Research-complete draft; callback security/acknowledgement unresolved. **Evidence snapshot:** 2026-12-06.

## Channels

| Channel | Transport/audience | Purpose | Trust posture |
|---|---|---|---|
| Notify | Asynchronous HTTP form POST, Netcash server → merchant server | Transaction status/data, including delayed outcomes | Preferred provider status evidence, but authenticate and correlate |
| Accept | HTTP form POST to payer browser return | Successful synchronous flow | Untrusted browser input; not sufficient alone |
| Decline | HTTP form POST to payer browser return | Declined synchronous flow | Untrusted browser input; not sufficient alone |
| Redirect | HTTP form POST to payer browser return | Cancellation or pending/non-real-time flow | Not payment evidence |

Delayed Bank EFT/Retail do not necessarily call Accept/Decline. Netcash says Notify has a retry plan but publishes no retry schedule.

## Notify envelope

Content type: `application/x-www-form-urlencoded`.

| Field | Meaning | Qualification |
|---|---|---|
| `TransactionAccepted` | Boolean-like provider outcome; “true” means successful | Exact lexical values unspecified |
| `Reason` | Transaction status/reason | Present in Notify Response page; absent from current Notify table |
| `CardHolderIpAddr` | Original request IP | Personal data; do not log by default |
| `RequestTrace` | Unique trace ID | Generic eCommerce schema; QR-specific table omits |
| `Reference` | Unique reference sent in original request | Primary merchant correlation candidate |
| `Extra1`–`Extra3` | m4–m6 echoed values | Opaque metadata |
| `Amount` | Amount sent to Netcash | Compare exactly with original; never binary float |
| `Method` | Numeric payment-method code | Source catalogues disagree; preserve raw |
| `ccToken`, `ccHolder`, `ccMasked`, `ccExpiry` | Conditional token/card metadata | Only card + m14=1 + live mode; excluded from P0 |

## Method-code drift

Current eCommerce page: 1 Credit card; 2 Bank EFT; 3 Retail; 4 Ozow; 5 MasterPass; 6 Visa Checkout; 7 Masterpass QR; 9 Payflex; 10 Flash1Voucher; 11 paymyway.

Separate Notify Response page: 1 Credit card; 2 Bank EFT; 3 Retail; 4 Instant EFT; 5 MasterPass; 6 Visa Click to Pay; 7 Masterpass QR; 8 Mobicred; 9 Payflex; 10 Flash1Voucher; 11 paymyway.

Code 4 naming differs; code 8 appears only in Notify Response. No closed enum is approved. Preserve raw values pending Netcash confirmation.

## Message-specific differences

- Accept: TransactionAccepted, CardHolderIpAddr, RequestTrace, Reference, Extra1–3, Amount, Method and conditional token fields.
- Decline: generic fields plus Reason; Method not listed in current Decline table.
- Redirect: generic fields plus Reason (e.g. pending EFT/Retail) and Method (2 Bank EFT / 3 Retail).
- Notify: generic fields; Reason is shown on Notify Response page but omitted from current eCommerce Notify table.
- QR Notify: QR-specific table omits RequestTrace and Method.

Treat fields not guaranteed by a message-specific schema as optional/unknown.

## Processing requirements

1. Enforce body-size and content-type limits at the HTTP adapter.
2. Parse form data without silently discarding duplicate keys; duplicate-key policy must be explicit and tested.
3. Preserve unknown provider fields, statuses and method codes.
4. Keep parsing, authenticity verification, correlation and payment-state transition separate.
5. Correlate using merchant reference and verify amount/currency against the original attempt. Extra fields alone are insufficient.
6. Browser returns are UX signals only; do not fulfil from Accept/Decline/Redirect.
7. Make merchant-side handling idempotent; provider duplicate/retry semantics are not specified.
8. Never automatically retry an initiation after uncertain submission.
9. Minimise retention of IP, cardholder, masked card, expiry and token data; never log secrets or raw payloads by default.
10. Keep receipt time distinct; reviewed fields do not establish a provider event timestamp.

## Authenticity, acknowledgement and replay

Reviewed public pages do not specify callback signatures/MACs, shared secrets, source-IP allowlists, nonce/timestamp, replay window, acknowledgement body/status or retry schedule. This is a critical unresolved security dependency.

Until Netcash supplies authoritative guidance or controlled tests prove a mechanism:
- syntactically valid callback ≠ authenticated callback;
- do not expose a misleading `verifyNetcashNotification` helper;
- consumers must independently verify origin through a Netcash-confirmed mechanism before financial state changes;
- do not claim exactly-once delivery or a specific retry policy.

## Trace lookup

TOC TEST documents a RequestTrace GET lookup returning JSON transaction details. Authentication, full schema, errors and guarantees remain incomplete. Candidate only; it does not replace callback authentication absent explicit Netcash confirmation.

Sources: [Pay Now eCommerce](https://api.netcash.co.za/inbound-payments/pay-now/pay-now-ecommerce/), [TOC TEST](https://api.netcash.co.za/inbound-payments/pay-now/toctest/), [Notify Response](https://api.netcash.co.za/inbound-payments/pay-now/notify-response/), [Scan to Pay](https://api.netcash.co.za/inbound-payments/pay-now/scan-to-pay/).


## M007 parser implementation profile

M007 implements syntax parsing only:

- Accept a raw form-urlencoded body string or an already-parsed URLSearchParams instance.
- Preserve input order, duplicate field names and unknown fields as an ordered pair array.
- Decode raw string components using application/x-www-form-urlencoded semantics: plus becomes space; percent-encoded bytes are decoded strictly; malformed percent escapes or invalid UTF-8 cause a generic parse error.
- Preserve provider values as strings. Do not coerce TransactionAccepted, Amount, Method, Reason or any other field.
- Do not authenticate, correlate, deduplicate, acknowledge, retry, persist or transition payment state.
- A successfully parsed message remains untrusted input. NCQ-006–008 and NCQ-015–017 remain open.
