# M002 — Netcash API Research and Contract Discovery

**Status:** Research complete; G1 owner decision pending  
**Prerequisite:** M001 accepted / G0 passed  
**Research snapshot:** 2026-12-06

## Objective

Establish evidence-backed wire contracts for Pay Now eCommerce (card and Instant EFT), Scan to Pay dynamic QR initiation, and notification/return lifecycle before implementation.

## Completed work

- Re-opened official Pay Now eCommerce, TOC TEST, Scan to Pay, Notify Response, NetConnector Setup and Pay Now overview documentation.
- Captured hosted form POST endpoint, method, top-level-window requirement, mandatory/optional field inventories, lengths/types and source inconsistencies.
- Captured dynamic QR endpoint, parameter names, credential roles, static/offline QR distinction and notification notes.
- Compared Notify/Accept/Decline/Redirect field inventories; identified conflicting method-code catalogues and Reason/RequestTrace/Method omissions.
- Documented Test Mode coverage, live-only methods, default R100 card limit, delayed-method return behaviour and RequestTrace lookup as candidate.
- Added synthetic request/callback fixtures and explicit implementation blockers.
- Updated source register, coverage matrix, limitations, sprint records and roadmap.

## Contract artifacts

- [Pay Now eCommerce form](../../contracts/pay-now-ecommerce.md)
- [Scan to Pay / QR](../../contracts/scan-to-pay.md)
- [Notification and lifecycle](../../contracts/notification-lifecycle.md)
- [Synthetic fixtures](../../contracts/fixtures/README.md)
- [Source register](../../docs/api/source-register.md)
- [Coverage matrix](../../docs/api/coverage-matrix.md)
- [Known limitations](../../docs/api/known-limitations.md)
- [G1 review record](G1-REVIEW.md)

## Findings that constrain design

1. Pay Now eCommerce is browser HTML form POST, not JSON REST.
2. Scan to Pay is URL construction plus QR encoding; static/offline QR is a separate operational mode.
3. Notify is the preferred asynchronous status/reconciliation channel; browser returns are not payment proof.
4. Documentation has field optionality, casing, Budget and method-code inconsistencies.
5. Callback authenticity, replay protection, acknowledgement and retry timing are not defined in reviewed public docs.
6. QR amount/reference constraints and URL encoding requirements are not defined.
7. Some payment methods (QR wallets, Bank EFT, SCode retail) are documented as live-only in Test Mode.

## Gate assessment

Documentation-level discovery is complete and unknowns are explicitly registered. Contracts are **drafts**, not verified wire specifications. No sandbox or live transactions were executed; no callback authenticity mechanism has been established.

G1 is ready for owner decision. The decision record, review criteria and explicit residual risks are maintained in [G1-REVIEW.md](G1-REVIEW.md). The owner may accept the research package for M003 design while retaining the listed unknowns as implementation blockers, or request specific corrections. This is not an invitation to implement payment operations.

No endpoint implementation is authorised by M002 research alone.
