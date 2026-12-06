# Netcash Provider Clarification Dossier — M009

**Status:** Prepared for submission; no provider response recorded  
**Applies to:** Current P0 only — Pay Now eCommerce hosted form, dynamic Scan to Pay URL and Notify parsing  
**Scope exclusion:** Statement retrieval/reconciliation remains outside this SDK. It is not part of this enquiry or M009.

## Purpose

Obtain authoritative answers to the specific provider-contract questions that prevent the SDK from making production compatibility and callback-trust claims. This dossier consolidates unresolved questions into a finite technical request. It does not presume undocumented Netcash behaviour.

## Requested response format

For each question, request:
- Current authoritative specification or exact documentation URL and revision date.
- Whether the behaviour is mandatory, optional or merchant-configurable.
- Exact positive and negative examples, with secrets and payer data redacted.
- Whether the answer differs by payment method, merchant configuration or Test Mode.
- Confirmation whether the answer applies to Pay Now eCommerce, Scan to Pay, or both.

## A. Callback authenticity and lifecycle — critical

| ID | Question requiring explicit answer | Evidence required |
|---|---|---|
| NQ-001 | Does Netcash cryptographically authenticate Notify callbacks? If yes, specify signature/MAC algorithm, canonical byte sequence, encoding, key provisioning/rotation, timestamp/nonce rules and verification examples. | Current specification and valid/invalid signature test vectors. |
| NQ-002 | If there is no cryptographic signature, what provider-supported mechanism allows a merchant to establish callback authenticity? | Written statement of the supported trust mechanism and its limitations. |
| NQ-003 | Are callback source IP ranges published and stable? Are they intended as a security control or merely operational guidance? | Official IP range list, change-notification process and explicit security qualification. |
| NQ-004 | What exact HTTP response status/body constitutes acknowledgement of Notify? What happens for non-2xx, timeout, connection reset or slow response? | Normative acknowledgement contract and observed test cases. |
| NQ-005 | What is the retry schedule, maximum retry duration and retryable failure classification? | Delivery/retry specification. |
| NQ-006 | Can the same notification be delivered more than once? Which fields form a stable event/transaction identity? | Duplicate-delivery contract and representative repeated payloads. |
| NQ-007 | Can events arrive out of order, including status regressions or delayed settlement? | Ordering and status-transition contract. |
| NQ-008 | Are callbacks replayable by an attacker or resent by Netcash? Are timestamps, nonces or replay windows present? | Replay controls and negative test vectors. |
| NQ-009 | Are Notify payloads guaranteed to be application/x-www-form-urlencoded, UTF-8, and delivered using POST? Are duplicate/unknown fields possible? | Exact wire-level contract and examples. |
| NQ-010 | Do QR-originated payments use the same callback contract and authenticity mechanism as hosted eCommerce? | Explicit cross-channel confirmation and QR callback examples. |

**Current SDK boundary:** the parser performs syntax handling only. It does not authenticate, acknowledge, deduplicate, correlate, order or settle events. No callback verification API may be designed until the provider contract is authoritative.

## B. Pay Now eCommerce form contract — high

| ID | Question requiring explicit answer | Evidence required |
|---|---|---|
| NQ-011 | What is the exact case-sensitive spelling of every POST field: m1, m2, p2, p3, p4, Budget and submit? | Canonical HTML form example and server-side field names. |
| NQ-012 | Is Budget mandatory for all merchants and payment methods? What values are accepted and what does each value mean? | Normative field definition and positive/negative examples. |
| NQ-013 | Which fields are required, optional or conditionally required by payment method or merchant configuration? | Field requirement matrix. |
| NQ-014 | What exact grammar, decimal separator, scale, minimum and maximum apply to p4? Are leading zeroes or trailing fractional zeroes accepted? | Amount constraints and boundary examples. |
| NQ-015 | What character repertoire and maximum lengths apply to p2, p3 and references? How are Unicode, reserved characters and control characters handled? | Character/length contract and encoding examples. |
| NQ-016 | Does the Pay Now service key always appear in the payer-facing form POST? Are there alternative tokenised/session-based hosted flows? | Security guidance and current supported alternatives, if any. |
| NQ-017 | Are field names and behaviours identical across card and Instant EFT, or do they vary by enabled method? | Per-method contract matrix. |

## C. Dynamic Scan to Pay URL contract — high

| ID | Question requiring explicit answer | Evidence required |
|---|---|---|
| NQ-018 | Confirm exact parameter names, casing, required/optional status and whether duplicate parameters are rejected. | Canonical URL examples. |
| NQ-019 | Which percent-encoding rules are accepted for spaces, plus signs, Unicode and reserved characters? Does the server decode once or more than once? | Positive/negative URL vectors. |
| NQ-020 | What are the accepted amount grammar, precision, bounds and currency assumptions? | Amount boundary contract. |
| NQ-021 | What are the maximum lengths and character constraints for P2 and Extra1–Extra3? | Parameter constraints. |
| NQ-022 | Which wallet/payment methods are currently supported, and which can be exercised in Test Mode? | Current support matrix and controlled test procedure. |
| NQ-023 | Is QR-originated payment completion reported through the same Notify endpoint and fields as hosted checkout? | Channel-specific callback examples and confirmation. |

## D. Test Mode and evidence procedure — high

| ID | Question requiring explicit answer | Evidence required |
|---|---|---|
| NQ-024 | Which card brands, Instant EFT methods and QR wallets are currently testable in Test Mode? | Dated merchant-facing support matrix. |
| NQ-025 | Does Test Mode behaviour differ from production for callbacks, authentication, redirect outcomes or payment method availability? | Explicit differences and caveats. |
| NQ-026 | Please provide safe test credentials/data, expected outcomes and a dedicated test merchant/paypoint procedure. | Official controlled test instructions; no production credentials. |
| NQ-027 | Can Netcash provide representative redacted Notify payloads for approved, declined, delayed, refunded and QR-originated outcomes? | Provider-originated fixtures with field semantics. |

## Existing documentary contradictions to resolve

1. The Pay Now eCommerce material and the April 2026 newsletter appear to differ on whether card subscriptions are testable in Test Mode. Subscriptions are outside current SDK scope; this is noted only because it demonstrates that the Test Mode support matrix needs a dated authoritative answer.
2. The refund material and April 2026 newsletter appear to differ on the payment rails covered by the newer refund API. Refunds are outside current SDK scope; no refund implementation is requested.
3. Pay Now form field casing, Budget requirements and optionality are not consistently expressed across the material reviewed.
4. QR parameter acceptance/decoding and callback equivalence with hosted checkout remain unverified.

## Existing official references

- [Pay Now overview](https://api.netcash.co.za/inbound-payments/pay-now/)
- [Pay Now eCommerce](https://api.netcash.co.za/inbound-payments/pay-now/pay-now-ecommerce/)
- [Scan to Pay](https://api.netcash.co.za/inbound-payments/pay-now/scan-to-pay/)
- [Pay Now TOC/Test](https://api.netcash.co.za/inbound-payments/pay-now/toctest/)
- [NetConnector Setup](https://api.netcash.co.za/standard-integration/netconnector-setup/)
- [Notify response](https://api.netcash.co.za/inbound-payments/pay-now/notify-response/)
- [Help — Scan to Pay](https://help.netcash.co.za/docs/quick-start-guides/pay-now-solutions/scan-to-pay/)
- [April 2026 newsletter](https://api.netcash.co.za/april-newsletter-2026/)

## Gate impact

- NQ-001–010 are required to reconsider PRD-001/002 and the callback trust boundary.
- NQ-011–017 are required to resolve or safely exclude affected eCommerce contract ambiguities.
- NQ-018–023 are required to resolve or safely exclude affected QR contract ambiguities.
- NQ-024–027 are required to establish the Test Mode evidence plan and select executable test cases.

A response that merely points to the same existing public pages without resolving the questions does not close the blockers. Answers must be recorded with source, date, exact contract language and corresponding tests or explicit exclusions.

## Submission and response log

| Date | Event | Result |
|---|---|---|
| 2026-12-06 | Dossier consolidated from M002/M008/M009 findings | Prepared; not yet submitted |
