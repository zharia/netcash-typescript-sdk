# Production Readiness Audit — M009-S001

**Audit date:** 2026-12-06  
**Branch:** development  
**Reviewed head:** cdbdb8838647aa3e45a420f909e74825f3cee9d4  
**Disposition:** Not production-ready; G4 blocked.

## Review scope

Reviewed every TypeScript source module, public export, runtime test suite, security/quality policy, package manifest and CI/security workflow.

## Positive controls

- Purpose-specific compile-time credential brands and runtime boundary validation.
- Validation errors expose safe field paths and do not echo rejected values.
- Exact decimal-string ZAR representation; no floating-point monetary inputs.
- Hosted checkout and dynamic QR builders are pure and perform no network request.
- Hosted checkout fields and returned form descriptor are frozen.
- Notification parser preserves duplicate/unknown fields, uses strict percent decoding for raw strings, freezes its result and does not echo callback payloads in parse errors.
- No automatic retry, payment state machine, fulfilment or webhook server is implemented.
- CI runs format, lint, strict typecheck, build, runtime tests and dependency audit.
- Gitleaks is enabled; Dependency Review runs on pull requests.
- Package is private and version 0.0.0, preventing accidental publication.

## Findings

### PRD-001 — Callback authenticity is unresolved

**Severity:** Critical  
**Evidence:** NCQ-006 and NCQ-017 remain open. Public documentation reviewed does not define a verifiable callback signature/MAC, shared secret, source validation or equivalent authenticity control.

**Impact:** A syntactically valid forged callback could otherwise be mistaken for payment evidence.

**Disposition:** Block all callback-driven financial state transitions and production claims. Do not implement a guessed verification helper. Obtain authoritative Netcash guidance and controlled evidence. If no mechanism exists, the product integration needs a separately designed compensating verification process.

### PRD-002 — Callback delivery/replay semantics are unresolved

**Severity:** High  
**Evidence:** NCQ-007–010 and NCQ-015–017 remain open.

**Impact:** A consumer cannot safely infer exactly-once delivery, event ordering, retry behaviour or acknowledgement semantics.

**Disposition:** Keep parser-only. Consumers must build idempotent ingestion and reconciliation; SDK must not claim delivery guarantees.

### PRD-003 — No sandbox contract evidence for implemented operations

**Severity:** High  
**Evidence:** Current test suite uses synthetic fixtures; no hosted checkout, QR-wallet or real Netcash callback was executed.

**Impact:** Unit tests prove SDK-local transformation behaviour, not Netcash interoperability.

**Disposition:** Prepare controlled Test Mode evidence for card and supported Instant EFT methods. QR wallets, Bank EFT, SCode Retail and subscription Test Mode guidance have source conflicts/live-only caveats. Do not use real funds without explicit approval.

### PRD-004 — Pay Now form wire ambiguities remain open

**Severity:** High  
**Evidence:** NCQ-001–005.

**Impact:** Field casing, Budget, optionality, amount grammar and character handling may differ from assumptions in the conservative builder profile.

**Disposition:** Keep implementation profile explicit; obtain Netcash confirmation or controlled test evidence before release.

### PRD-005 — Dynamic QR provider decoding remains unverified

**Severity:** High  
**Evidence:** NCQ-012–014.

**Impact:** Standards-based URLSearchParams encoding and local round-trip tests do not prove Netcash accepts every encoded value or amount/reference shape.

**Disposition:** Keep QR builder pre-release; perform controlled sandbox/live-wallet compatibility tests only under an approved test plan.

### PRD-006 — Package publication is intentionally disabled

**Severity:** Release blocker (not a security defect)  
**Evidence:** package.json has private=true and version 0.0.0.

**Impact:** npm publication is intentionally prevented.

**Disposition:** Preserve until G4/G5 pass and owner explicitly authorises publication. Then review package name ownership, version, exports, provenance, tarball contents, README examples and rollback process.

### PRD-007 — No first-party reconciliation client

**Severity:** High operational gap  
**Evidence:** M008 identified the Full Daily Statement as Netcash's comprehensive reconciliation source. This SDK does not request or parse statements.

**Impact:** The SDK cannot offer a complete merchant ledger or reconcile notifications to settled statement entries.

**Disposition:** Current P0 remains unchanged. Statement reconciliation is the highest-priority future extension but requires separate owner approval and a dedicated SOAP/NIF design milestone.

## Security boundary recommendations

1. Do not expose a verifyNetcashNotification API until a Netcash-confirmed mechanism exists.
2. Keep notification parsing separate from callback authenticity, correlation, merchant state transitions and fulfilment.
3. Enforce request body size, content type, request timeout and ingress controls in the consuming HTTP adapter.
4. Treat Pay Now service-key form output as sensitive; do not log or persist it in client analytics.
5. Keep MerchantToken, SVK and Pay Now service key purpose-bound and separately configured.
6. Do not automatically retry a checkout/refund/financial mutation after an ambiguous timeout.
7. Reconcile financial state against authoritative statement data when available.
8. Keep package private and do not publish while any operation is represented as production-ready without evidence.

## Current verification evidence

- CI and security workflows pass on the reviewed development head; see current workflow runs linked from the repository Actions tab.
- Latest Nix matrix: x86_64-linux and aarch64-linux pass; aarch64-darwin remains queued. x86_64-darwin was removed from the matrix because of hosted runner resource availability. Historical M001/G0 evidence covers all four Nix systems.
- These checks validate code/build/security hygiene, not Netcash interoperability.

## G4 disposition

**Blocked.** The critical callback authenticity gap and high-severity provider interoperability gaps remain. This is a documented finding, not a request for the owner to inspect individual source files. The next meaningful external dependency is authoritative Netcash clarification and controlled test evidence.
