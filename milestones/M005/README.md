# M005 — Pay Now eCommerce

**Status:** **Accepted — G3 implementation gate passed 2026-12-06**  
**Prerequisites:** M002 G1 and M003 G2 accepted; M004 core infrastructure accepted  
**Branch:** development

## Objective

Implement a pure, deterministic builder for the documented Netcash Pay Now hosted eCommerce HTML form POST. The SDK prepares form data; the integrating application renders and submits the form from the payer's browser.

## Delivered

- Typed checkout input using the M004 purpose-bound credentials and exact ZAR amount.
- Runtime validation of required and selected optional fields.
- Fixed Netcash action URL, POST method, top-level target and form encoding metadata.
- Deterministic field mapping and explicit omission of unsupported fields.
- Runtime tests for exact field output, validation, optional mapping and credential-safe errors.
- Compile-time checks for distinct credential roles and exact monetary typing.
- Public API documentation, wire-contract profile and coverage updates.

## Conservative implementation profile

- Emit M1 and M2 in uppercase, matching the official HTML example and synthetic fixture. Do not emit duplicate lowercase aliases. NCQ-001 remains open because the field table uses lowercase and case sensitivity is undocumented.
- Emit Budget=Y; do not expose N while NCQ-002 remains open.
- Support only m4/m5/m6, m9 and m11 from the documented optional set. Exclude m10 because it modifies callback URLs; exclude m14/m15 because tokenisation is outside P0.
- Preserve amount text exactly. Do not infer p4 range, precision, padding or rounding.
- Validate documented maximum character counts using Unicode code points, but do not claim that Netcash accepts every Unicode character or that this is its byte-counting rule (NCQ-005 remains open).
- p2 uniqueness and one-time use are caller responsibilities; the pure SDK cannot enforce global uniqueness.

## Security boundaries

- The Pay Now service key is included in the browser form POST by Netcash design. It is not secret from the payer's browser. Never put it in application bundles, URLs, logs, analytics or error messages.
- Do not log or persist the returned form fields indiscriminately.
- No payment submission, browser navigation, callback authentication, persistence, retry or fulfilment is implemented.
- A returned form description is not evidence that a payment was initiated or paid.
- Netcash Test Mode remains a merchant-side NetConnector setting; the SDK does not expose a local switch or claim to verify it.

## Implementation and verification

- [G3 feature review](G3-REVIEW.md)
- [Public API](../../docs/architecture/public-api.md)
- [Wire contract and conservative profile](../../contracts/pay-now-ecommerce.md)
- [Coverage matrix](../../docs/api/coverage-matrix.md)
- [CI](https://github.com/zharia/netcash-typescript-sdk/actions/runs/47682338226) and [Security](https://github.com/zharia/netcash-typescript-sdk/actions/runs/47682338257) passed.
- No sandbox or live transaction was executed; production release remains blocked by later security/release gates and unresolved provider evidence.
