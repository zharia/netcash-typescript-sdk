# M006 — Scan to Pay Dynamic QR

**Status:** In progress — M006-S001  
**Prerequisites:** M002 G1, M003 G2, M004 core infrastructure and M005 G3 accepted  
**Branch:** development

## Objective

Implement a pure builder for the documented Netcash dynamic Scan to Pay URL. The SDK constructs the payment URL; the integrating application renders the QR image and owns its display/lifecycle.

## Included

- Purpose-bound MerchantToken and Software Vendor Key inputs.
- Exact decimal-string ZAR amount, without inferred provider range or precision.
- Required unique merchant reference, with uniqueness remaining caller-owned.
- Documented query parameter casing: MerchantToken, M2, Amount, P2, Extra1, Extra2 and Extra3.
- Standards-based URLSearchParams encoding and deterministic parameter insertion order.
- Tests for required/optional parameters, reserved characters, non-ASCII values and safe validation errors.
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

## Exit criteria

- [ ] Pure URL builder with fixed Netcash endpoint.
- [ ] Runtime and compile-time tests pass.
- [ ] API docs, contract profile and coverage matrix updated.
- [ ] CI and security checks pass.
- [ ] G3 feature review evidence prepared.
