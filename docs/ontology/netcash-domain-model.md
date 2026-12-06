# Netcash Domain Ontology

**Status:** Domain model v0.3 — M002 research incorporated; M003 design in progress  
**Research snapshot:** 2026-12-06  
**Scope:** Intended first-party Netcash TypeScript SDK: Pay Now hosted eCommerce (card and Instant EFT), Scan to Pay/QR initiation, and payment notification lifecycle. Candidate Netcash services remain outside committed scope until separately approved.

This ontology defines concepts and invariants the SDK is intended to represent. It does not assert that every concept is a Netcash API resource, nor that Netcash exposes a REST resource model. Pay Now eCommerce is documented as an HTML form POST to a hosted payment page; the SDK must represent that protocol faithfully rather than disguise it as a JSON API.

## 1. Evidence and modelling status

| Mark | Meaning |
|---|---|
| **Documented** | Supported by official Netcash documentation reviewed for this snapshot |
| **SDK concept** | Internal/public SDK abstraction proposed to make application behaviour explicit; not necessarily a provider resource |
| **Unresolved** | Requires further provider confirmation, controlled test evidence, or later owner decision |

Primary sources and detailed source IDs are maintained in [the API source register](../api/source-register.md). M002 contracts remain research-backed drafts, not verified sandbox wire specifications.

## 2. Bounded context map

| Bounded context | Responsibility | Initial scope |
|---|---|---|
| Merchant Configuration | Purpose-bound credentials and merchant-side settings | P0 configuration inputs; no account-management API assumed |
| Pay Now Hosted Checkout | Construct a valid hosted payment instruction | **P0** |
| Scan to Pay | Construct a dynamic QR/payment URL | **P0** |
| Payment Correlation | Relate merchant reference, attempt and provider evidence | **P0** |
| Payment Notification | Parse provider form-post data without conflating parsing and trust | **P0 parsing only; trust mechanism unresolved** |
| Provider Transaction Evidence | Preserve provider fields and source evidence without inventing states | **P0** |
| Additional Netcash Services | Vault, refunds, subscriptions, payment requests, billing, reconciliation and NIWS | Candidate only; separate approval and contracts |

## 3. Core domain concepts and invariants

### 3.1 Purpose-bound credentials

| Concept | Kind | Wire role / invariant |
|---|---|---|
| Pay Now Service Key | Secret credential | eCommerce form m1; selects configured Pay Now service/account context |
| Software Vendor Key (SVK) | Secret/identifier | m2; identifies software origin, not merchant account |
| Merchant Token | Secret credential | Scan to Pay merchant/paypoint context; not the eCommerce key |
| Vault Service Key | Secret credential | Separate Vault context; outside P0 |
| Test Mode | Merchant configuration | NetConnector setting; a local flag cannot prove live readiness |

Credential types must be distinct in TypeScript even where wire values are all strings. The Pay Now service key is necessarily transmitted in the hosted checkout form to Netcash; therefore it must be treated as sensitive form output, not embedded in application JavaScript bundles, logs, URLs, analytics or error messages. The SDK must not claim that the key can remain secret from the payer's browser during the documented form POST.

### 3.2 Payment intention, instruction and attempt

- **Payment Intention** — merchant application's commercial intent to collect an amount for a business purpose.
- **Payment Instruction** — provider-specific data prepared for a channel: hosted HTML form fields or dynamic QR URL parameters.
- **Payment Attempt** — one initiation attempt. Pay Now p2 is documented unique/use-once; a new attempt must not silently reuse it.
- **Provider Transaction Evidence** — evidence reported by Netcash, identified by available fields such as Reference and RequestTrace; do not invent a universal transaction ID.
- **Payment Channel** — hosted checkout or Scan to Pay QR; distinct from the payer's funding method.
- **Payment Method** — raw provider-reported method code plus optional known interpretation. Preserve unknown and conflicting values.

The SDK prepares instructions; it does not own merchant order persistence, fulfilment or settlement accounting.

### 3.3 Money

Represent monetary values without binary floating point or implicit rounding. The proposed public API accepts a decimal string and currency discriminator; P0 eCommerce establishes ZAR. QR amount grammar remains unresolved. A string preserves caller intent and permits exact wire mapping, but does not itself prove provider acceptance. Do not impose unverified range or precision limits.

### 3.4 Hosted checkout instruction

Pay Now eCommerce is an HTML form POST to the fixed Netcash hosted endpoint. The SDK returns a serialisable form description (action, method, target and ordered fields); it does not perform browser navigation or submit the form. The host application renders/submits it in the payer's browser. The service key determines account context and enabled payment methods.

Wire field casing and optionality remain contract unknowns. Do not silently normalise source discrepancies. Tokenisation fields are excluded from P0.

### 3.5 Scan to Pay instruction

Scan to Pay creates a dynamic QR payment URL from MerchantToken, M2/SVK, Amount, P2 and documented optional Extra fields. URL construction and QR image rendering are separate. Static/offline MerchantToken-only QR is a separate deferred operational mode. QR generation is not payment evidence.

### 3.6 Notification and browser-return evidence

| Message | Meaning | Trust posture |
|---|---|---|
| Notify | Asynchronous provider server post, including delayed outcomes | Parseable evidence; authenticity mechanism unresolved |
| Accept | Payer-browser return for synchronous success flow | Untrusted UX signal; not payment proof |
| Decline | Payer-browser return for synchronous decline flow | Untrusted UX signal |
| Redirect | Cancellation or pending/non-real-time return | Not success evidence |

Parsing is not authentication. A parsed notification must not be treated as trusted or drive a financial state transition until an application has applied an independently established authenticity, correlation and amount-verification policy. This SDK does not claim to provide provider authenticity verification in P0.

### 3.7 Provider payload preservation

- Preserve raw TransactionAccepted, Method, Reason and unknown fields.
- Preserve duplicate form keys as multiple values; do not silently select first/last.
- Known field interpretation is additive and non-destructive.
- Do not publish an exhaustive method enum while official catalogues disagree.
- Distinguish provider-reported amount from merchant expected amount.
- Do not infer event time where the provider payload supplies none.

## 4. Proposed package boundaries

The package remains a single small ESM TypeScript library. These are source-level boundaries, not separately published packages:

- core/ — shared validation/error primitives and exact amount representation.
- credentials/ — purpose-bound credential types and redaction-safe helpers.
- pay-now/ecommerce/ — hosted form contract and builder.
- pay-now/scan-to-pay/ — dynamic QR URL contract and builder.
- notifications/ — form-urlencoded parsing and raw-field preservation.
- index.ts — curated public exports.

Do not add a generic provider interface, HTTP client, persistence layer, event bus, QR renderer, or merchant payment state machine.

## 5. Lifecycle and evidence

Merchant-side intention/attempt lifecycle proposals are not Netcash statuses. The SDK returns prepared instructions and parsed evidence; the consuming application owns persistence and state transitions.

TransactionAccepted must remain a provider raw value. It must not be renamed to settled, paid, or fundsReceived without a separate evidenced semantic mapping. Authorisation, provider transaction acceptance, settlement and bank reconciliation are distinct facts.

## 6. Security and operational invariants

1. Hosted checkout only; do not collect PAN, CVV or sensitive authentication data.
2. Keep purpose-bound credentials out of application bundles, logs, analytics and URLs. The Pay Now key is necessarily present in the hosted form POST payload and must be handled as sensitive form output.
3. Fixed documented Netcash hosts only; use standards-compliant URL encoding without claiming undocumented decoding behaviour.
4. No automatic retries of financial initiation.
5. No browser-return-only payment confirmation.
6. Notification parsing, authenticity, correlation and business-state transition are separate steps.
7. Enforce bounded input sizes at application HTTP adapters; do not pretend the pure parser authenticates.
8. Unknown provider fields/statuses are preserved; malformed or duplicate fields are surfaced explicitly.
9. Synthetic fixtures are not sandbox evidence; live tests remain opt-in and owner-approved.

## 7. Unresolved contract questions

The authoritative register is [docs/api/known-limitations.md](../api/known-limitations.md). Critical blockers include callback authenticity/replay/acknowledgement/retry, method-code drift, form casing/optionality, exact amount grammar and QR encoding/limits. M003 design must not close these by assumption.

## 8. M003 design status

M002 G1 was accepted by the owner on 2026-12-06. The M003 public API proposal is recorded in [public-api.md](../architecture/public-api.md). The proposed design remains subject to the M003 G2 architecture gate before implementation.
