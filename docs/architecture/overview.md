# Architecture Overview

The architecture models Netcash's actual integration surfaces. This is a small, provider-specific ESM TypeScript library, not a generic payment-provider framework.

See the [system-context diagram](system-context.md) for the end-to-end component view and trust boundaries.

## Integration surfaces

1. **Pay Now eCommerce:** construct an HTML form POST to Netcash's hosted page. Not JSON REST; the SDK does not submit it.
2. **Scan to Pay:** construct the documented dynamic QR URL. QR image rendering is outside this package.
3. **Notifications:** parse form-urlencoded provider messages while keeping authenticity verification and merchant state transitions separate.
4. **NIWS/SOAP:** separate candidate service family; outside P0. No SOAP/WCF or NIF client is included.

## Source-level modules

- core/ — exact amount representation, shared errors and validation.
- credentials/ — purpose-bound credential types and safe redaction.
- pay-now/ecommerce/ — hosted checkout form builder.
- pay-now/scan-to-pay/ — dynamic QR URL builder.
- notifications/ — duplicate-preserving form parser and raw notification representation.
- index.ts — curated public API.

These are source-level boundaries, not separate packages. Keep implementation compact and avoid speculative abstraction.

## Runtime model

The P0 operations are pure transformations:
- validated merchant input → hosted form description;
- validated QR input → encoded URL;
- raw form-urlencoded pairs → parsed notification representation.

No network transport, merchant persistence, browser navigation, payment fulfilment or settlement ledger is owned by the P0 SDK.

## Test/live configuration

Netcash Test Mode is configured in the merchant's NetConnector account. A local SDK flag cannot switch or verify that remote setting. P0 must document the merchant-side setup, expose test/live limitations and avoid implying that a generated form is in test mode merely because a caller labels it so. Any future local mode metadata must be explicitly described as caller-declared, not remotely verified.

## Domain boundaries

Keep payment intention/order, payment instruction, payment attempt, provider transaction evidence, browser return, asynchronous notification and settlement evidence distinct. The SDK prepares instructions and parses evidence; the consuming application owns persistence and payment-state transitions.

## Guardrails

- No generic PaymentProvider interface.
- No arbitrary destination URLs; only fixed documented Netcash hosts.
- No floating-point monetary values or silent rounding.
- No closed method/status enums while provider sources disagree.
- No callback-authenticity claims without an official mechanism and verification evidence.
- No blind retries after uncertain initiation.
- No browser return treated as payment confirmation.
- No tokenisation, subscriptions, refunds, payment requests, statement retrieval/reconciliation or RequestTrace lookup in P0.

**Scope note:** Statement reconciliation is explicitly outside the current SDK scope. M008 recorded it solely as potential future work; it is not an active milestone or implementation commitment.

See the [public API proposal](public-api.md), [domain ontology](../ontology/netcash-domain-model.md), [system context](system-context.md) and [M002 contracts](../../contracts/README.md).
