# M002 — Netcash API Research and Contract Discovery

**Status:** Accepted — G1 passed  
**Prerequisite:** M001 accepted / G0 passed  
**Research snapshot:** 2026-12-06  
**Owner acceptance:** 2026-12-06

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

## Gate result

**G1 accepted by the owner on 2026-12-06.** M003 ontology and public API design is authorised. The accepted research package remains documentation-backed; contracts are drafts rather than verified wire specifications. No sandbox or live transaction was executed.

Unresolved provider questions remain open in the [limitations register](../../docs/api/known-limitations.md). Acceptance does not silently close them or authorise production payment operations.
