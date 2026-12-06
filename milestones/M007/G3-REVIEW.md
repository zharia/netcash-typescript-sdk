# M007 G3 — Notification Parser Feature Review

**Status:** **Implementation accepted — G3 passed 2026-12-06**
**Implementation commit:** eec449ecaf403b632b229b1de83741583c2bcf6f

## Disposition

The duplicate-preserving notification syntax parser is implemented and its G3 implementation gate is passed. This acceptance covers parsing only. It does not establish callback authenticity, safe financial state transitions or production readiness.

## Delivered

- parsePayNowNotification(input: string | URLSearchParams).
- Strict form-urlencoded decoding for raw strings: plus-to-space semantics, percent decoding, malformed escape rejection and invalid UTF-8 rejection.
- Ordered JSON-serialisable name/value pairs preserving duplicate names and unknown fields.
- Raw values remain strings; no coercion of TransactionAccepted, Amount, Method or Reason.
- Frozen result, pair list and individual pairs.
- Generic safe parse errors do not echo raw callback content.
- Explicit public exports and documentation of the parser trust boundary.

## Verification

- [CI](https://github.com/zharia/netcash-typescript-sdk/actions/runs/47683589634): passed — format, lint, strict typecheck, build, **24 runtime tests (24 passed, 0 failed)** and moderate-threshold dependency audit.
- [Security](https://github.com/zharia/netcash-typescript-sdk/actions/runs/47683589606): passed — Gitleaks; PR-only Dependency Review skipped on push.
- [Nix matrix after runner adjustment](https://github.com/zharia/netcash-typescript-sdk/actions/runs/47683735912): x86_64-linux and aarch64-linux passed; aarch64-darwin queued at last check. The x86_64-darwin runner has been removed from the CI matrix due resource availability. M001/G0 retains historical evidence for all four Nix systems.

## Explicit non-claims

- No callback signature, MAC, shared secret, source-IP allowlist or authenticity mechanism is implemented.
- No replay window, idempotency, acknowledgement, retry schedule or event ordering is assumed.
- No correlation, amount verification, persistence, payment state machine, fulfilment or webhook server is implemented.
- Browser Accept/Decline/Redirect returns remain untrusted UX signals.
- A parsed Notify message is not authenticated payment evidence.
- No sandbox/live callback was received or verified.

## Remaining blockers

NCQ-006–010 and NCQ-015–017 remain open. These are material provider-contract/security dependencies for any future callback-driven financial state transition.

## Gate checklist

- [x] Parser and public types implemented.
- [x] Duplicate and unknown-field preservation tested.
- [x] Strict decoding and malformed payload tests passed.
- [x] Safe error behaviour and immutable representation tested.
- [x] Documentation, contract and coverage updated.
- [x] CI and security checks passed.
- [x] G3 implementation gate passed.

**Next:** M008 evaluates whether additional Netcash services justify inclusion. No service expansion is implied by this acceptance.
