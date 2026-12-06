# Netcash Domain Ontology

**Status:** Domain model v0.2 — research-informed, not yet a wire-contract specification  
**Research snapshot:** 2026-12-06  
**Scope:** Intended first-party Netcash TypeScript SDK: Pay Now hosted eCommerce (card and Instant EFT), Scan to Pay/QR initiation, and payment notification lifecycle. Candidate Netcash services remain outside committed scope until separately approved.

This ontology defines concepts and invariants the SDK is intended to represent. It does not assert that every concept is a Netcash API resource, nor that Netcash exposes a REST resource model. Pay Now eCommerce is documented as an HTML form POST to a hosted payment page; the SDK must represent that protocol faithfully rather than disguise it as a JSON API.

## 1. Evidence and modelling status

| Mark | Meaning |
|---|---|
| **Documented** | Supported by official Netcash documentation reviewed for this snapshot |
| **SDK concept** | Internal/public SDK abstraction proposed to make application behaviour explicit; not necessarily a provider resource |
| **Unresolved** | Requires full contract discovery, test evidence, or owner decision before implementation |

Primary sources:
- [Pay Now eCommerce](https://api.netcash.co.za/inbound-payments/pay-now/pay-now-ecommerce/) — hosted payment form, configuration, fields, postbacks and notification data.
- [Scan to Pay](https://api.netcash.co.za/inbound-payments/pay-now/scan-to-pay/) — QR initiation and notification guidance.
- [NetConnector setup](https://api.netcash.co.za/standard-integration/netconnector-setup/) — account/service configuration and credential distinctions.
- [Netcash Web Service Methods](https://api.netcash.co.za/ws-methods/) — catalogue for potential web-service operations.

The source register in `docs/api/source-register.md` assigns project source IDs. A source URL is evidence for discovery; it is not a substitute for recording exact field constraints and protocol behaviour in `contracts/`.

## 2. Bounded context map

The SDK is Netcash-specific. It does not introduce a generic payment-provider interface or pretend hosted form POST, QR URL construction and Netcash web-service operations share one transport.

| Bounded context | Responsibility | Initial scope |
|---|---|---|
| Merchant Configuration | Netcash account, enabled services, keys, postback destinations and test/live configuration | Configuration model; no account-management API assumed |
| Pay Now Hosted Checkout | Construct a valid hosted payment instruction for the configured Pay Now service | **P0** |
| Scan to Pay | Construct a QR/payment URL using merchant/paypoint token and payment reference | **P0** |
| Payment Correlation | Relate merchant intent, provider reference, trace and notification | **P0** |
| Payment Notification | Parse and validate inbound Netcash form-post data; separate parsing from trust/acceptance | **P0** |
| Provider Transaction Evidence | Preserve provider fields and source evidence without inventing states | **P0** |
| Additional Netcash Services | Vault, refunds, subscriptions, payment requests, billing, reconciliation and NIWS operations | Candidate only; separate approval and contracts |

## 3. Core entities and value concepts

### 3.1 Merchant and configuration

| Concept | Kind | Definition and invariant |
|---|---|---|
| Merchant | Provider party | Netcash account receiving proceeds. Not the SDK consumer or payer. |
| Pay Now Service Configuration | SDK concept | Local representation of enabled options, test setting and configured postback endpoints. Not assumed retrievable through an API. |
| Pay Now Service Key | Credential | Secret represented by Pay Now form field `m1`. Identifies the configured Pay Now service/account context. Not a Vault key or Merchant Token. |
| Software Vendor Key (SVK) | Credential/identifier | Netcash-issued software-origin identifier represented by `m2`. Identifies software origin, not merchant account. |
| Merchant Token | Credential/identifier | Scan to Pay merchant/paypoint context used in QR initiation. Not the Pay Now service key. |
| Vault Service Key | Credential | Separate credential for Vault-related access. Outside P0 unless tokenisation is approved. |
| Test Mode | Configuration | NetConnector setting that changes test behaviour. A local flag cannot establish live readiness. |
| Postback Endpoint | Configuration | Merchant-configured destination for Notify, Accept, Decline or Redirect callbacks. URL requirements and M10 behaviour belong in the contract. |

**Credential invariant:** credentials are purpose-bound. A Pay Now Service Key must not be accepted in a Merchant Token or Vault Service Key position merely because all are strings.

### 3.2 Commercial intent and payment attempt

| Concept | Kind | Definition and invariant |
|---|---|---|
| Payment Intention | SDK aggregate | Application's commercial intent to collect a stated amount for a business purpose. Exists independently of Netcash submission. |
| Payment Amount | Value object | Exact monetary quantity. No binary floating-point representation; no silent rounding. |
| Currency | Value object | Pay Now eCommerce amount is documented in South African Rand (ZAR). Do not imply multi-currency settlement. |
| Merchant Reference | Value object | Merchant-assigned correlation reference. Pay Now `p2` is documented as unique and must be used only once. Exact limits belong in the wire contract. |
| Payment Description | Value object | Goods/services description represented by Pay Now `p3`. Validate provider length/character rules from captured evidence. |
| Payment Instruction | SDK concept | Concrete provider-specific instruction prepared from an intention. Pay Now: form fields; Scan to Pay: URL inputs. |
| Payment Attempt | SDK aggregate | One initiation attempt associated with an intention. A new attempt must not silently reuse a one-use reference. |
| Provider Transaction | Provider evidence concept | Transaction identified by Netcash fields such as Reference and/or RequestTrace. Do not assume a universal transaction ID. |
| Request Trace | Provider identifier | Netcash `RequestTrace`, used to trace a transaction and documented for trace lookup. Not the merchant reference. |
| Payment Method | Provider-reported classification | Method used (e.g. card, Instant EFT, Bank EFT, retail or supported wallet). Preserve raw method code separately from documented meaning. |
| Payment Channel | SDK concept | Entry mechanism such as hosted checkout or Scan to Pay QR. Not the same as funding/payment method. |
| Payer | External party | Person/entity making payment. SDK need not store payer identity or cardholder data. |
| Extra Data | Correlation metadata | Pay Now `m4`, `m5`, `m6` are returned as Extra1–Extra3 in relevant posts. Opaque merchant values, not trusted business facts. |
| Return Payload | Provider input/output data | `m10` can be appended to browser return URLs as query data per guide. Not secure and not proof of payment. |

### 3.3 Hosted checkout instruction

**Documented protocol:** Pay Now eCommerce uses an HTML form POST to Netcash's hosted Pay Now page. The service key determines account context and available payment options. This is not a JSON REST create-payment call.

The SDK should:
1. accept a validated merchant-owned payment instruction;
2. map it to exact documented Pay Now wire fields;
3. produce a safe form-post representation for the consuming application;
4. avoid collecting or transmitting raw card data to the merchant application;
5. distinguish form submission, payer browser return and authoritative server notification.

Wire names and case must match the contract fixture. Do not rename fields in the provider-facing payload.

### 3.4 Scan to Pay / QR

| Concept | Kind | Definition |
|---|---|---|
| Scan to Pay Instruction | SDK concept | Merchant/paypoint-specific initiation data used to create QR/payment URL. |
| QR Payload / Payment URL | Derived representation | URL suitable for encoding as a QR image by the application. URL construction and QR image rendering are separate concerns. |
| Merchant Token | Credential/identifier | Token identifying the configured merchant/paypoint context. |
| QR Reference | Correlation value | Unique payment reference associated with the intention; documented as `P2` in the QR flow. |
| QR Amount | Value object | Amount included in the initiation URL; exact formatting and bounds must be contract-tested. |
| QR Extra Fields | Correlation metadata | Optional Extra1–Extra3 values where supported by the documented URL. |

The QR is an **initiation channel**, not a payment rail. The payer's wallet/bank application and the actual payment method are distinct. Do not infer payment from QR display, scan, or URL generation.

## 4. Notification and return semantics

Netcash documents distinct endpoints with different audiences and purposes:

| Message | Direction / audience | Domain meaning | Authority |
|---|---|---|---|
| Notify | Netcash server → merchant server, asynchronously | Payment status and transaction data; documented for all transactions and delayed methods | Primary reconciliation/status input, subject to authenticity and correlation |
| Accept | Netcash → payer browser/merchant return page | Synchronous customer-facing successful flow | Not sufficient alone to settle merchant records |
| Decline | Netcash → payer browser/merchant return page | Synchronous customer-facing declined flow | Not a complete lifecycle feed |
| Redirect | Netcash → payer browser/merchant return page | Cancellation, return, or pending/delayed payment guidance | Does not mean payment succeeded |

**Critical invariant:** browser return, redirect, HTTP 2xx, generated QR, or successful form construction is not proof that funds were received.

### 4.1 Notification envelope

The documented Pay Now notification is an `application/x-www-form-urlencoded` POST. The initial known field family includes:

- `TransactionAccepted`
- `CardHolderIpAddr`
- `RequestTrace`
- `Reference`
- `Extra1`, `Extra2`, `Extra3`
- `Amount`
- `Method`
- conditional card-token metadata when tokenisation and live-mode conditions apply

This is an initial field inventory, not a complete validated schema. Exact optionality, encoding, duplicate-field handling, authenticity/signature mechanism, IP trust, retry policy and acknowledgement rules remain contract-discovery items.

### 4.2 Notification processing concepts

| Concept | Definition |
|---|---|
| Raw Notification | Original inbound bytes/fields, retained only as permitted and with sensitive-data controls |
| Parsed Notification | Typed interpretation of known fields plus preserved unknown fields |
| Correlation Result | Match (or failure) against merchant reference/payment attempt and expected amount |
| Authenticity Result | Evidence that notification came from an expected Netcash channel; mechanism must be established from official contract |
| Notification Decision | Processing outcome after parsing, validation and correlation |
| Payment Evidence | Normalized evidence supporting an application payment-state transition |
| Notification Replay | Re-delivery of a previously received message; handling must be idempotent at merchant boundary |
| Unknown Provider Field | Unrecognized field; preserve where safe, do not reject solely because it is unknown unless contract requires strictness |

Parsing is not authentication. A syntactically valid form post is not automatically trusted. The SDK may provide parsers/validators, but the consuming application owns durable payment-state updates and fulfilment.

## 5. Lifecycle model

The SDK must not invent one universal Netcash status enum. Use separate lifecycles and preserve provider evidence.

### 5.1 SDK payment-intention lifecycle (proposed)

`Draft → Prepared → Initiated → AwaitingEvidence → [Paid | Declined | Pending | Cancelled | Expired | ReconciliationRequired]`

This is a **merchant-side conceptual lifecycle**, not a claim about Netcash's exact statuses. A delayed method can remain pending after the payer leaves the hosted page. Terminality and transition rules require domain design and contract evidence.

### 5.2 Payment attempt lifecycle (proposed)

`Created → InstructionPrepared → Submitted/Presented → ProviderEvidenceReceived → Reconciled`

Exception paths may include `PreparationFailed`, `SubmissionUnknown`, `AwaitingNotification`, `CorrelationFailed`, `Rejected` and `Expired`.

`Submitted/Presented` is channel-dependent: a browser form is submitted by the host application; a QR URL is presented/encoded. The SDK must not claim it knows the payer completed the action.

### 5.3 Provider evidence

Represent provider evidence with:
- source message type (Notify, Accept, Decline, Redirect, trace lookup, or later service);
- raw documented provider status/boolean and method code;
- reference and trace identifiers when present;
- amount and currency as received;
- observed time and receipt time, when available;
- parsing, authenticity and correlation outcomes;
- original source-contract version.

Do not map `TransactionAccepted` to “settled” without defining what Netcash means by successful transaction and what merchant accounting event is justified. Authorization, successful payment processing, settlement and bank reconciliation are distinct financial concepts.

## 6. Relationship diagram

```mermaid
flowchart TD
    M[Merchant / Netcash Account] --> CFG[Pay Now Configuration]
    CFG --> KEY[Pay Now Service Key]
    CFG --> SVK[Software Vendor Key]
    CFG --> URLS[Postback Endpoints]
    M --> MT[Merchant Token / Paypoint]

    PI[Merchant Payment Intention] --> PA[Payment Attempt]
    PA -->|hosted checkout| H[Pay Now Form Instruction]
    PA -->|scan initiation| Q[Scan to Pay Instruction]
    H -->|form POST| NP[Netcash Hosted Pay Now]
    Q -->|QR/payment URL| NP
    NP --> PT[Provider Transaction Evidence]

    NP -->|Notify POST| N[Raw Notification]
    NP -->|Accept / Decline / Redirect| R[Browser Return]
    N --> P[Parse + Validate + Correlate]
    P --> E[Payment Evidence]
    PT --> E
    E --> REC[Merchant Reconciliation / State Update]

    PI -. correlation reference .-> PA
    PA -. merchant reference .-> PT
    Q -. Merchant Token .-> MT
```

This is conceptual. It does not imply Netcash exposes these as REST resources or that every arrow is a synchronous API operation.

## 7. Cross-cutting invariants

1. **Protocol fidelity:** hosted form POST, QR URL construction and NIWS/SOAP operations remain distinct transport contracts.
2. **Reference uniqueness:** Pay Now `p2` is documented as unique and used once; do not silently reuse it for another initiation.
3. **Money integrity:** exact decimal/minor-unit representation; ZAR for documented Pay Now eCommerce amount; validate formatting without rounding.
4. **Credential separation:** Pay Now key, SVK, Merchant Token and Vault key are distinct types/roles.
5. **Evidence hierarchy:** asynchronous Notify is the preferred status/reconciliation input in the Pay Now guide; browser returns are user experience, not authoritative payment proof.
6. **Unknown preservation:** unknown fields and provider method/status values must not be silently coerced into known values.
7. **Idempotency:** notification processing and merchant state updates must tolerate duplicate delivery. Do not invent provider-side idempotency guarantees.
8. **No unsafe retry:** never retry an uncertain financial initiation automatically without evidence repetition is safe.
9. **Data minimisation:** do not persist raw card data. Token-related fields are sensitive and outside P0 unless Vault/tokenisation receives dedicated security design.
10. **No false fulfilment:** payment intention, attempt, provider acceptance, payment completion, settlement and reconciliation are separate facts.
11. **Scope discipline:** candidate services are not part of the public SDK merely because Netcash documents them.

## 8. Candidate contexts — not yet in P0

These may be added only after dedicated source/contract review and owner-approved scope decision:

- Vault / card tokenisation and stored payment credential
- Refund instruction and refund outcome
- Subscription mandate, schedule and recurring charge
- Payment request / invoice collection
- Billing batch and NIWS_NIF
- Reconciliation statement, transaction report and settlement record
- Additional NIWS operations

Each requires its own protocol, credential, state, failure, security and testability model. Do not attach them as optional fields to the P0 payment aggregate.

## 9. Open ontology questions

- Exact Pay Now field constraints, encoding, case sensitivity and optionality across current docs.
- Complete Scan to Pay URL contract, including encoding, amount/reference limits and optional parameter rules.
- Notification authenticity mechanism and recommended verification procedure.
- Duplicate notification semantics, retry intervals, acknowledgement response and replay window.
- Exact provider meaning and transition semantics of `TransactionAccepted`, including delayed methods.
- Complete method-code catalogue and versioning policy.
- Trace lookup contract, availability and failure behaviour.
- Whether provider transaction identifiers beyond RequestTrace/Reference are consistently available.
- Refund, reversal, cancellation, chargeback and settlement evidence models.
- Test/live differences and test coverage for card, Instant EFT, QR wallets and delayed methods.

No implementation may close these questions by guesswork. Update the source register, contract artifacts, coverage matrix and this ontology together when evidence changes.


## 10. M002 contract-discovery amendments (2026-12-06)

The M002 wire-contract drafts in `contracts/` refine the initial research-informed model:

- Pay Now eCommerce is a browser HTML form POST to the hosted Pay Now page; it is not a JSON create-payment operation. The recommended target is the top-level window (`_top`), not an iframe.
- Scan to Pay uses a distinct QR URL contract with MerchantToken, M2/SVK, Amount and P2. MerchantToken-only static QR is a separate offline failsafe, not a dynamic invoice payment instruction.
- Notify is the preferred asynchronous status channel, including delayed Bank EFT/Retail outcomes. Accept/Decline/Redirect remain payer-facing browser returns and are not proof of funds.
- The current documentation is inconsistent on m1/m2 casing, Budget values, optional-field flags, Reason presence and payment-method codes. These are wire-level unknowns, not matters for the ontology to silently normalise.
- QR-specific notification documentation omits RequestTrace and Method fields present in the generic Pay Now schema. Model these as optional provider evidence until confirmed.
- Callback authenticity, replay, acknowledgement and retry schedule are unresolved. Parsing a callback does not authenticate it.
- Preserve raw payment-method/status values. No exhaustive provider enum is approved by M002.
- The public M002 contract drafts and limitations register supersede any earlier assumption that the initial field inventory is complete.

These amendments do not authorise implementation. G1 owner review remains required before M003 public API design.
