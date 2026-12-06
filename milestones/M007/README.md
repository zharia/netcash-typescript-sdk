# M007 — Notifications and Payment Lifecycle Parsing

**Status:** **Accepted — G3 implementation gate passed 2026-12-06**
**Prerequisites:** M002 G1 and M003 G2 accepted; M004–M006 accepted
**Branch:** development

## Objective

Implement a safe, duplicate-preserving parser for documented Pay Now form-urlencoded Notify/Accept/Decline/Redirect payloads. Parsing is deliberately separate from authenticity verification, correlation, payment-state transition and fulfilment.

## Delivered

- Parse raw application/x-www-form-urlencoded body strings and URLSearchParams.
- Preserve field order, duplicate keys and unknown fields as ordered name/value pairs.
- Strictly reject malformed percent escapes and invalid UTF-8 sequences for raw string input.
- Preserve provider values as strings; do not coerce booleans, amounts, methods or statuses.
- Return a frozen, JSON-serialisable pair-array representation.
- Generic parse errors do not disclose raw callback bodies.
- Tests cover duplicates, unknown fields, encoding, malformed payloads, immutability and input-type boundaries.
- Public exports, API docs, lifecycle contract and coverage matrix updated.

## Exclusions

No callback authentication/signature, source-IP trust, replay detection, idempotency, correlation, retry, acknowledgement, webhook server, merchant persistence, payment state machine or fulfilment. These remain blocked by NCQ-006–010 and NCQ-015–017.

## Security boundary

A parsed notification is untrusted input. It is not authenticated, correlated, accepted, settled or safe to fulfil against. Browser returns are not payment confirmation. The consuming application must apply its own ingress controls and payment-state policy until Netcash documents and verifies callback authenticity.

## Verification

- [G3 feature review](G3-REVIEW.md)
- [Parser implementation](../../src/notifications/parse-notification.ts)
- [Runtime tests](../../tests/notifications.test.mjs)
- [Lifecycle contract](../../contracts/notification-lifecycle.md)
- [CI](https://github.com/zharia/netcash-typescript-sdk/actions/runs/47683589634): 24 runtime tests passed, format/lint/typecheck/build/audit passed.
- [Security](https://github.com/zharia/netcash-typescript-sdk/actions/runs/47683589606): passed.
- [Current Nix matrix](https://github.com/zharia/netcash-typescript-sdk/actions/runs/47683735912): Linux jobs passed; aarch64-darwin queued. x86_64-darwin removed due runner resource availability; historical four-system M001 evidence retained.
- No sandbox or live callback was executed.

## Gate boundary

G3 accepts the parser implementation only. It does not resolve callback authenticity, replay, retry, acknowledgement, correlation or settlement semantics and does not authorise callback-driven fulfilment.
