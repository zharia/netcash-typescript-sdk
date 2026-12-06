# M006 G3 — Scan to Pay Dynamic QR Feature Review

**Status:** **ACCEPTED — implementation gate passed 2026-12-06**  
**Scope:** Pure dynamic Scan to Pay URL construction  
**Implementation commit:** 534bff353a5e409e94decfd812594e2e774b7539

## Disposition

G3 is accepted. The pure URL builder, runtime validation, public exports, deterministic tests, contract profile, API documentation and coverage record are complete. CI and security checks passed.

This is implementation acceptance only. It is not evidence of successful Netcash QR decoding, a sandbox/live payment, callback authenticity or production readiness.

## Implementation evidence

- Public operation: createScanToPayUrl(input: ScanToPayInput): URL.
- Fixed endpoint: https://paynow.netcash.co.za/Site/PayNowQR.aspx.
- Query names preserve documented casing: MerchantToken, M2, Amount, P2, Extra1, Extra2, Extra3.
- MerchantToken and issued ISV SVK are distinct branded credentials.
- Amount text is preserved exactly; no unverified precision/range constraints are imposed.
- P2 is required but its maximum length/character repertoire remain unresolved; uniqueness is caller-owned.
- URLSearchParams encodes spaces, plus, ampersand, percent and non-ASCII values; tests confirm round-trip through the standard parser.
- Optional Extra1–Extra3 are omitted when absent; no undocumented limits are imposed.
- No Pay Now eCommerce service key, static/offline QR, QR image renderer or payment-state claim is included.

## Verification

- [CI](https://github.com/zharia/netcash-typescript-sdk/actions/runs/47683030515): passed — format, lint, strict typecheck, build, 17 runtime tests and moderate-threshold dependency audit.
- [Security](https://github.com/zharia/netcash-typescript-sdk/actions/runs/47683030427): passed — Gitleaks; PR-only Dependency Review skipped on push.
- [Nix matrix](https://github.com/zharia/netcash-typescript-sdk/actions/runs/47683030463): x86_64-linux and aarch64-linux passed. Darwin reruns remained queued; all four pinned Nix environments were previously verified at M001/G0.

## Limitations retained

- NCQ-012: QR amount precision/range remains unknown.
- NCQ-013: P2 length and accepted characters remain unknown.
- NCQ-014: URL encoding/Netcash decoding compatibility remains unverified despite standards-based encoding.
- NCQ-015–017: callback configuration, field omissions, authenticity, replay and retry remain unresolved.
- Wallet methods listed live-only have not been tested.
- No sandbox or live transaction was executed.

## Gate checklist

- [x] Source and wire contract linked.
- [x] Pure builder and runtime schema implemented.
- [x] Tests cover required/optional fields, parameter casing, encoding and invalid inputs.
- [x] Public API docs and coverage matrix updated.
- [x] CI and security checks passed.
- [x] Provider unknowns remain explicit.
- [x] G3 implementation gate accepted.

**Next:** M007 notification parsing. G4 security and G5 release gates remain outstanding.
