# M005 G3 — Pay Now eCommerce Feature Review

**Status:** **ACCEPTED — implementation gate passed 2026-12-06**  
**Scope:** Pure Pay Now eCommerce hosted-form construction  
**Implementation commit:** 7903d67d0364f50f7dd163d3b5a025aa291dbe72

## Disposition

G3 is accepted. The schema, pure builder, deterministic runtime tests, compile-time contracts, public exports, contract profile, API documentation and coverage record are present and internally consistent. CI and security checks passed.

This is an implementation acceptance only. It is not sandbox interoperability evidence, callback-authenticity approval, production readiness or release authorisation.

## Implementation evidence

- Public operation: createPayNowCheckoutForm(input): HostedCheckoutForm.
- Fixed action: https://paynow.netcash.co.za/site/paynow.aspx.
- Fixed method/target/encoding: POST, _top, application/x-www-form-urlencoded.
- Exact ZAR amount text is preserved; floating-point values are rejected at the runtime boundary.
- Pay Now service key and SVK are separate branded inputs and map to M1/M2.
- Supported optional mappings: extra1→m4, extra2→m5, extra3→m6, payerEmail→m9, payerMobile→m11.
- m10, m14 and m15 are excluded.
- p2 uniqueness and one-time use are caller responsibilities.
- Returned fields are frozen and explicitly documented as sensitive output because the service key is part of the payer-browser POST.

## Verification

- [CI](https://github.com/zharia/netcash-typescript-sdk/actions/runs/47682338226): passed — format, lint, strict typecheck, build, 12 runtime tests and moderate-threshold dependency audit.
- [Security](https://github.com/zharia/netcash-typescript-sdk/actions/runs/47682338257): passed — Gitleaks. Dependency Review is PR-only and was skipped on this push.
- Current Nix run: Linux jobs passed; Darwin reruns queued. The pinned Nix environment was already verified on all four declared platforms in [M001 G0 evidence](../M001/G0-EVIDENCE.md).

## Provider limitations deliberately retained

- NCQ-001: M1/M2 case sensitivity remains unconfirmed. Implementation emits uppercase as in the official HTML example and does not emit duplicate aliases.
- NCQ-002: Budget=N remains unexposed; implementation uses Y.
- NCQ-003: optional-field documentation conflicts remain open; only the conservative documented subset is exposed.
- NCQ-004: p4 provider precision/range/rounding remains unknown; amount text is preserved without inferred constraints.
- NCQ-005: provider character repertoire and encoding remain unknown. Local maximum lengths count Unicode code points; this is not a claim about Netcash byte counting or accepted characters.
- No sandbox transaction or live transaction was executed.
- No callback authentication, replay protection, fulfilment or settlement semantics are implemented.

## Gate checklist

- [x] Provider source and wire contract linked.
- [x] Runtime schema and pure builder implemented.
- [x] Deterministic tests cover required fields, optional mapping, fixed protocol metadata, malformed inputs and credential-safe errors.
- [x] Compile-time tests prove credential roles are distinct and money is string-valued.
- [x] Public API docs and coverage matrix updated.
- [x] CI and security checks passed.
- [x] Unresolved provider assumptions remain explicit.
- [x] G3 implementation gate accepted.

**Next:** M006 Scan to Pay dynamic QR URL construction. G4 security and G5 release gates remain outstanding for any production release.
