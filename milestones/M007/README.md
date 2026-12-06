# M007 — Notifications and Payment Lifecycle Parsing

**Status:** In progress — M007-S001  
**Prerequisites:** M002 G1 and M003 G2 accepted; M004–M006 accepted  
**Branch:** development

## Objective

Implement a safe, duplicate-preserving parser for documented Pay Now form-urlencoded Notify/Accept/Decline/Redirect payloads. Parsing is deliberately separate from authenticity verification, correlation, payment-state transition and fulfilment.

## Included

- Parse raw application/x-www-form-urlencoded body strings and URLSearchParams.
- Preserve field order, duplicate keys and unknown fields.
- Strictly reject malformed percent escapes and invalid UTF-8 sequences for raw string input.
- Preserve raw provider values; do not coerce booleans, amounts, methods or statuses.
- Expose a JSON-serialisable pair-array representation.
- Tests for duplicates, unknown fields, encoding, malformed payloads and input-type boundaries.
- Documentation of trust boundaries and unresolved callback controls.

## Exclusions

No callback authentication/signature, source-IP trust, replay detection, idempotency, correlation, retry, acknowledgement, webhook server, merchant persistence, payment state machine or fulfilment. These remain blocked by NCQ-006–010 and NCQ-015–017.

## Security boundary

A parsed notification is untrusted input. It is not authenticated, correlated, accepted, settled or safe to fulfil against. Browser returns are not payment confirmation. The consuming application must apply its own ingress controls and payment-state policy until Netcash documents and verifies callback authenticity.

## Exit criteria

- [ ] Duplicate-preserving parser implemented.
- [ ] Runtime and compile-time tests pass.
- [ ] API docs, lifecycle contract and coverage matrix updated.
- [ ] CI and security checks pass.
- [ ] G3 feature review evidence prepared.
