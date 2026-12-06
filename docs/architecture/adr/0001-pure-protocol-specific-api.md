# ADR-0001 — Pure, Protocol-Specific P0 API Boundaries

**Status:** Accepted — M003 G2 owner decision 2026-12-06  
**Date:** 2026-12-06

## Context

M002 research established three materially different integration surfaces: hosted Pay Now HTML form POST, Scan to Pay dynamic QR URL construction, and asynchronous form-urlencoded notification parsing. None is a general JSON payment API. The initial SDK should remain small and should not imply control over merchant persistence, browser navigation, fulfilment or settlement.

## Accepted decision

Expose three pure operations: construct a hosted checkout form description, construct a dynamic Scan to Pay URL, and parse a notification representation. Keep each protocol in its own source module. Use exact decimal strings for amounts, purpose-bound credential types, runtime validation and duplicate-preserving notification fields. Keep network submission and payment-state transitions outside the SDK.

## Alternatives considered

- Generic PaymentProvider abstraction: rejected because the documented protocols and credential models do not share a meaningful common transport contract.
- SDK-owned HTTP checkout submission: rejected because the documented eCommerce flow is payer-browser form POST.
- SDK-owned webhook server or payment state machine: rejected because callback authenticity and lifecycle guarantees are unresolved and merchant persistence belongs to the integrating application.
- QR image generation in the core package: rejected because the provider contract supplies a payment URL; image rendering is a separate presentation concern.

## Consequences

The public API is explicit and testable as pure transformations. Consumers retain responsibility for browser form rendering, inbound HTTP controls, callback authenticity policy, correlation, persistence and fulfilment. The SDK cannot claim payment success or settlement.

## Evidence and constraints

See M002 contracts, NCQ-001–NCQ-022, the [public API proposal](../public-api.md), and the [domain ontology](../../ontology/netcash-domain-model.md). G2 acceptance is recorded in [M003/G2-REVIEW.md](../../../milestones/M003/G2-REVIEW.md).
