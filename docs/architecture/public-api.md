# Public API — M003 accepted design

**Status:** Accepted by owner 2026-12-06; core primitives implemented under M004.  
**Scope:** Pay Now hosted eCommerce, Scan to Pay dynamic QR, and notification parsing.  
**Compatibility:** Package is pre-1.0; names remain subject to implementation evidence and contract constraints.

## Core primitives delivered in M004

- NetcashSdkError, NetcashValidationError, NetcashParseError and NetcashContractError.
- parseZARAmount and ZARAmount; decimal text only, with no range or precision assumptions.
- parsePayNowServiceKey, parseSoftwareVendorKey and parseMerchantToken; branded purpose-specific credential types.
- decimalAmountSchema and zarAmountSchema for protocol-boundary composition.

Validation errors expose safe field paths without echoing rejected values. MerchantToken is only checked for non-emptiness because its accepted GUID textual grammar is not established.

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

## 3. Contract decisions that remain gated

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

## 4. Explicit non-goals

No generic provider abstraction, network client, hosted-page scraping, QR rendering, webhook server, callback authentication, merchant persistence, fulfilment, settlement model, tokenisation, refunds, subscriptions, payment requests, automatic retry or RequestTrace lookup.
