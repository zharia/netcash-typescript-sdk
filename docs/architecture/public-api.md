# Public API — M003 accepted design

**Status:** Accepted by owner 2026-12-06; M004 core primitives accepted and M005 eCommerce builder implemented.  
**Scope:** Pay Now hosted eCommerce, Scan to Pay dynamic QR, and notification parsing.  
**Compatibility:** Package is pre-1.0; names remain subject to implementation evidence and contract constraints.

## Core primitives delivered in M004

- NetcashSdkError, NetcashValidationError, NetcashParseError and NetcashContractError.
- parseZARAmount and ZARAmount; decimal text only, with no range or precision assumptions.
- parsePayNowServiceKey, parseSoftwareVendorKey and parseMerchantToken; branded purpose-specific credential types.
- decimalAmountSchema and zarAmountSchema for protocol-boundary composition.

Validation errors expose safe field paths without echoing rejected values. MerchantToken is only checked for non-emptiness because its accepted GUID textual grammar is not established.

## Pay Now eCommerce — M005

The public builder is:

```ts
createPayNowCheckoutForm(input: PayNowCheckoutInput): HostedCheckoutForm
```

Input fields are the branded Pay Now service key and Software Vendor Key, a caller-supplied unique merchant reference, description, exact ZAR amount, and optional Extra1–Extra3, payer email and payer mobile values.

The result is a frozen, deterministic description of the Netcash form:

- fixed action: https://paynow.netcash.co.za/site/paynow.aspx
- method: POST
- target: _top
- encoding: application/x-www-form-urlencoded
- ordered field map: M1, M2, p2, p3, p4, Budget and submit, followed by supplied optional fields.

M005 emits uppercase M1/M2 because that casing appears in the official HTML sample. It does not emit lowercase aliases. Budget is fixed to Y. These are conservative implementation-profile choices, not proof that the unresolved provider discrepancies have been clarified.

The builder does not create HTML, submit the form, navigate a browser or contact Netcash. The consuming application must render a real form and submit it from the payer's browser. The returned fields include the Pay Now service key; they are sensitive output and must not be logged, sent to analytics or embedded in an application JavaScript bundle.

Supported optional fields map as follows: extra1 → m4, extra2 → m5, extra3 → m6, payerEmail → m9, payerMobile → m11. m10 is excluded because it mutates callback URLs; m14/m15 are excluded because tokenisation and subscriptions are outside P0. p2 uniqueness and single-use are caller responsibilities.

## 1. Design principles

1. Expose Netcash concepts and protocol distinctions directly. No generic payment-provider client.
2. Pure builders only: no implicit network requests, browser navigation, persistence or payment-state mutation.
3. Validate at input boundaries with Zod; expose TypeScript types.
4. Exact monetary strings only. Reject JavaScript number inputs; never round or coerce.
5. Purpose-bound credential types prevent accidental interchange of Pay Now service key, SVK and Merchant Token.
6. Preserve provider method/status strings and unknown fields.
7. Parse callbacks without claiming authenticity. Parsing, authenticity, correlation and merchant state transition remain distinct.
8. Return deterministic, serialisable values suitable for server rendering and browser form construction.

## 2. Accepted API boundaries

Implementation proceeds in dependency order: core primitives (M004), Pay Now eCommerce (M005), Scan to Pay (M006), then notification parsing and lifecycle guidance (M007).

## Scan to Pay dynamic QR — M006

The public builder is `createScanToPayUrl(input: ScanToPayInput): URL`. It returns a URL for the fixed Netcash dynamic QR endpoint and appends MerchantToken, M2, Amount and P2, followed by optional Extra1–Extra3 using URLSearchParams. It does not render an image, submit a payment or confirm payment. The issued ISV SVK is used for M2; the published non-ISV default is never embedded. Amount text is preserved, while QR amount bounds/precision and P2 length/charset remain unresolved.

Example:

```ts
const qrUrl = createScanToPayUrl({
  merchantToken: parseMerchantToken(merchantTokenValue),
  softwareVendorKey: parseSoftwareVendorKey(issuedSoftwareVendorKey),
  amount: parseZARAmount({ currency: 'ZAR', value: '125.00' }),
  reference: 'INVOICE-2026-001',
  extra1: 'POS-01',
});

// Render qrUrl.toString() as a QR code in the consuming application.
```

## Notification parsing — M007

The parser signature is `parsePayNowNotification(input: string | URLSearchParams): ParsedPayNowNotification`. It returns an ordered, JSON-serialisable array of name/value pairs so duplicate keys and unknown provider fields survive. Raw strings are decoded strictly using form-urlencoded rules; malformed percent escapes and invalid UTF-8 raise NetcashParseError. Values remain strings. Parsing makes no authenticity, correlation, acknowledgement or payment-state claim.

## 4. Contract decisions that remain gated

| Question | Design treatment |
|---|---|
| M1/M2 case | M005 emits uppercase as in the HTML sample; do not emit both; NCQ-001 remains open |
| Budget | M005 uses Y; NCQ-002 remains open |
| Optional field flags | Conservative documented subset; NCQ-003 remains open |
| p4/QR amount grammar | String-only exact input; no inferred bounds; NCQ-004/012 |
| Character repertoire | No undocumented transliteration; NCQ-005/013 |
| Callback authenticity/replay/ack | Parser explicitly unauthenticated; NCQ-006–008/017 |
| Method codes | Preserve raw string; no closed enum; NCQ-011 |
| QR parameter encoding | Standards-compliant URL API; verify provider decoding; NCQ-014 |

## 5. Explicit non-goals

No generic provider abstraction, network client, hosted-page scraping, QR rendering, webhook server, callback authentication, merchant persistence, fulfilment, settlement model, tokenisation, refunds, subscriptions, payment requests, automatic retry or RequestTrace lookup.
