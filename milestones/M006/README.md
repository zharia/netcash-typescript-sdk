# M006 — Scan to Pay Dynamic QR

**Status:** **Accepted — G3 implementation gate passed 2026-12-06**  
**Prerequisites:** M002 G1, M003 G2, M004 core infrastructure and M005 G3 accepted  
**Branch:** development

## Objective

Implement a pure builder for the documented Netcash dynamic Scan to Pay URL. The SDK constructs the payment URL; the integrating application renders the QR image and owns its display/lifecycle.

## Delivered

- Purpose-bound MerchantToken and Software Vendor Key inputs.
- Exact decimal-string ZAR amount, without inferred provider range or precision.
- Required unique merchant reference, with uniqueness remaining caller-owned.
- Documented query parameter casing: MerchantToken, M2, Amount, P2, Extra1, Extra2 and Extra3.
- Standards-based URLSearchParams encoding and deterministic parameter insertion order.
- Runtime tests for required/optional parameters, reserved characters, non-ASCII values and safe validation errors.
- Public exports, API docs, contract profile and coverage updates.

## Conservative constraints

- M2 is included using the issued ISV Software Vendor Key; no published non-ISV default is embedded.
- MerchantToken is only checked for non-emptiness because the documented GUID textual grammar is unresolved.
- P2 and Amount are validated as non-empty/exact decimal text respectively, without undocumented maximum, range or precision assumptions.
- Optional Extra1–Extra3 are omitted when absent; no undocumented length constraints are imposed.
- URL encoding is standards-based SDK behaviour, not proof that every encoded value is accepted by Netcash (NCQ-014 remains open).
- Static/offline QR is excluded; it is not an invoice-specific payment confirmation.

## Security and lifecycle boundaries

- No QR image generation, network request, callback server, callback authentication, payment-state transition or fulfilment.
- Constructing a QR URL does not mean that the payer has paid.
- Callback omissions, authenticity, replay, retry and configuration ambiguities remain in M002 limitations.

## Implementation and verification

- [G3 feature review](G3-REVIEW.md)
- [Public API](../../docs/architecture/public-api.md)
- [Wire contract and conservative profile](../../contracts/scan-to-pay.md)
- [Coverage matrix](../../docs/api/coverage-matrix.md)
- [CI](https://github.com/zharia/netcash-typescript-sdk/actions/runs/47683030515) and [Security](https://github.com/zharia/netcash-typescript-sdk/actions/runs/47683030427) passed.
- [Nix matrix](https://github.com/zharia/netcash-typescript-sdk/actions/runs/47683030463): both Linux jobs passed; prior M001 evidence covers all four platforms.
- No sandbox or live transaction was executed; production release remains blocked by later security/release gates and unresolved provider evidence.
