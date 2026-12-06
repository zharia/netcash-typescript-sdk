# Proposed Public API — M003

**Status:** Design proposal; M002 G1 accepted; M003 G2 review preparation  
**Scope:** Pay Now hosted eCommerce, Scan to Pay dynamic QR, and notification parsing.  
**Compatibility:** Package is pre-1.0; names remain provisional until G2 acceptance.

## 1. Design principles

1. Expose Netcash concepts and protocol distinctions directly. No generic payment-provider client.
2. Pure builders only: no implicit network requests, browser navigation, persistence or payment-state mutation.
3. Validate at input boundaries with Zod; expose inferred TypeScript types.
4. Exact monetary strings only. Reject JavaScript number inputs; never round or coerce.
5. Purpose-bound credential types prevent accidental interchange of Pay Now service key, SVK and Merchant Token.
6. Preserve provider method/status strings and unknown fields.
7. Parse callbacks without claiming authenticity. Parsing, authenticity, correlation and merchant state transition remain distinct.
8. Return deterministic, serialisable values suitable for server rendering and browser form construction.

## 2. Proposed public surface

The proposed amount type is an object with currency fixed to ZAR and a decimal-string value. The value is never a JavaScript number.

Proposed public type shapes:

    export type PayNowServiceKey = string & { readonly __brand: "PayNowServiceKey" };
    export type SoftwareVendorKey = string & { readonly __brand: "SoftwareVendorKey" };
    export type MerchantToken = string & { readonly __brand: "MerchantToken" };

    export interface ZARAmount {
      readonly currency: "ZAR";
      readonly value: string;
    }

    export interface HostedFormField {
      readonly name: string;
      readonly value: string;
    }

    export interface HostedCheckoutForm {
      readonly action: "https://paynow.netcash.co.za/site/paynow.aspx";
      readonly method: "POST";
      readonly target: "_top";
      readonly encoding: "application/x-www-form-urlencoded";
      readonly fields: readonly HostedFormField[];
    }

Credential constructors are explicit runtime parsers: parsePayNowServiceKey(value), parseSoftwareVendorKey(value), and parseMerchantToken(value). They validate only constraints supported by evidence: the documented 36-character length for the key roles, and non-emptiness for MerchantToken. MerchantToken is described as a GUID, but exact accepted textual form is not specified; do not impose a stricter GUID grammar until confirmed. Do not assume an undocumented alphabet for the AN fields. The branded values are compile-time distinctions, not a substitute for runtime validation. Accept only unsigned decimal notation using ASCII digits and an optional decimal point; reject whitespace, signs, exponent notation and locale separators. Do not trim, round, pad or otherwise normalise the supplied value. Precision and range remain subject to NCQ-004/012.

Pay Now credential input contains a branded PayNowServiceKey and SoftwareVendorKey. Scan to Pay input contains a branded MerchantToken and SoftwareVendorKey. The three branded string types are constructed through explicit runtime validation helpers and are not interchangeable at compile time.

The checkout input contains credentials, unique merchant reference, description, exact amount, optional payer email/mobile and optional three-element extra-data tuple.

    export interface PayNowCheckoutInput {
      readonly credentials: {
        readonly serviceKey: PayNowServiceKey;
        readonly softwareVendorKey: SoftwareVendorKey;
      };
      readonly reference: string;
      readonly description: string;
      readonly amount: ZARAmount;
      readonly payer?: { readonly email?: string; readonly mobile?: string };
      readonly extra?: readonly [string?, string?, string?];
    }

    export interface ScanToPayInput {
      readonly merchantToken: MerchantToken;
      readonly softwareVendorKey: SoftwareVendorKey;
      readonly reference: string;
      readonly amount: ZARAmount;
      readonly extra?: readonly [string?, string?, string?];
    }

The checkout result is a serialisable object containing:
- action fixed to https://paynow.netcash.co.za/site/paynow.aspx;
- method fixed to POST;
- target fixed to _top;
- encoding application/x-www-form-urlencoded;
- ordered readonly name/value fields.

Proposed function: createPayNowCheckoutForm(input): HostedCheckoutForm.

The Scan to Pay input contains MerchantToken, SoftwareVendorKey, unique reference, exact amount and optional Extra1–Extra3. Proposed function: createScanToPayUrl(input): URL.

Credential brands disappear at runtime; runtime validation remains mandatory.

The amount type intentionally accepts a decimal string. Implementation must validate a conservative lexical grammar without imposing unverified Netcash range/precision limits. It must not accept number, exponent notation, locale separators or silently normalise caller input. Exact Pay Now p4 and QR formatting remain governed by NCQ-004 and NCQ-012.

## 3. Checkout form semantics

The builder returns data; the consuming application renders a form and submits it from the payer's browser. The SDK must not provide an HTTP submit operation.

- Endpoint, method and _top target are fixed constants.
- Budget is emitted as Y in the initial supported profile, following the documented example; the table/prose discrepancy remains NCQ-002.
- Tokenisation fields m14/m15 and m16–m20 are excluded.
- m10 is excluded by default because it appends untrusted query data to callback URLs.
- Optional payer/extra fields are emitted only when supplied and within documented lengths.
- M1/M2 casing remains unresolved (NCQ-001). Field mapping must be isolated behind an internal wire-profile constant and not spread through public types. Before implementation is accepted, selected casing must be confirmed by provider guidance or controlled sandbox evidence. Do not emit both variants.

## 4. Scan to Pay semantics

- Use only the fixed documented QR endpoint.
- Construct query parameters with the platform URL/URLSearchParams implementation; never concatenate caller values.
- Preserve documented parameter spelling/case.
- Do not invent parameter order, amount constraints or P2 length/charset.
- Return a URL, not a QR image and not a payment status.
- Static/offline MerchantToken-only QR remains outside P0.

## 5. Notification parser surface

The proposed FormFieldBag is a readonly array of readonly [name, value] pairs. This preserves duplicate keys and original field order while remaining JSON-serialisable.

ParsedPayNowNotification contains:
- all fields as a duplicate-preserving ordered pair list;
- optional raw lexical values for TransactionAccepted, Reference, RequestTrace, Amount, Method and Reason;
- unknown fields as a separate ordered pair list.

Proposed function: parsePayNowNotification(input: string | URLSearchParams): ParsedPayNowNotification. For string input, percent-decoding must be strict and malformed escape sequences must produce NetcashParseError; URLSearchParams input is already decoded by the platform.

The parser must:
- preserve duplicate keys and unknown fields;
- retain raw lexical values, especially TransactionAccepted, Amount and Method;
- never coerce TransactionAccepted to boolean or Method to a closed enum;
- avoid logging or retaining payloads outside the returned value;
- throw a typed parse/validation error for malformed encoding or invalid input shape;
- make no authenticity, freshness, replay, correlation or settlement claim.

The parser is a low-level utility. An HTTP adapter belongs to the consuming application and must enforce request-size, content-type and transport controls before invoking it.

## 6. Error model

Use a small hierarchy:
- NetcashSdkError — stable base class with safe code and cause.
- NetcashValidationError — invalid caller input; include field paths, never secret values.
- NetcashParseError — malformed callback representation; never echo raw body.
- NetcashContractError — impossible internal/provider contract condition; preserve safe diagnostic metadata.

Do not create transport, retry, authentication or payment-state errors until those operations exist and have evidence-backed semantics.

## 7. Test/live configuration\n\nNetcash Test Mode is configured in the merchant's NetConnector account. The SDK cannot toggle or verify this remote setting. P0 documents the merchant-side setup and testability limits; it must not offer a local boolean that falsely implies the provider is in test mode. Any future local mode metadata must be caller-declared and clearly distinguished from verified remote configuration.\n\n## 8. Explicit non-goals

No generic provider abstraction, network client, hosted-page scraping, QR rendering, webhook server, callback authentication, merchant persistence, fulfilment, settlement model, tokenisation, refunds, subscriptions, payment requests, automatic retry or RequestTrace lookup.

## 9. Contract decisions that remain gated

| Question | Design treatment |
|---|---|
| M1/M2 case | Isolate in internal wire profile; do not emit both; NCQ-001 |
| Budget | Initial profile uses Y; NCQ-002 remains open |
| Optional field flags | Conservative documented subset; NCQ-003 remains open |
| p4/QR amount grammar | String-only exact input; no inferred bounds; NCQ-004/012 |
| Character repertoire | No undocumented transliteration; NCQ-005/013 |
| Callback authenticity/replay/ack | Parser explicitly unauthenticated; NCQ-006–008/017 |
| Method codes | Preserve raw string; no closed enum; NCQ-011 |
| QR parameter encoding | Standards-compliant URL API; verify provider decoding; NCQ-014 |

## 10. Proposed source layout

- src/index.ts
- src/core/errors.ts
- src/core/amount.ts
- src/credentials/credentials.ts
- src/pay-now/ecommerce/schema.ts
- src/pay-now/ecommerce/form.ts
- src/pay-now/scan-to-pay/schema.ts
- src/pay-now/scan-to-pay/url.ts
- src/notifications/schema.ts
- src/notifications/parse.ts

Keep schemas close to their protocol boundary. Public exports are explicit from index.ts; internal wire constants are not exported.

## 11. G2 acceptance checklist

- [ ] Public surface reflects Netcash-specific protocol boundaries.
- [ ] No operation implies network submission, payment success or settlement.
- [ ] Exact amount handling rejects binary floating point and silent rounding.
- [ ] Credential roles are type-distinct and runtime-validated.
- [ ] Callback parsing preserves duplicate and unknown fields without asserting authenticity.
- [ ] Wire unknowns are isolated and linked to NCQ records.
- [ ] Source layout is proportionate to the small P0 SDK.
- [ ] Security and quality guardrails are satisfied.
- [ ] Owner accepts M003 design for M004 implementation planning.
