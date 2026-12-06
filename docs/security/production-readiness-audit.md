# Production Readiness Audit — M009-S001

**Audit date:** 2026-12-06  
**Branch:** development  
**Disposition:** Not production-ready; G4 blocked.

## Review scope

Reviewed every TypeScript source module, public export, runtime test suite, security/quality policy, package manifest and CI/security workflow. Added a P0 threat model, consumer integration guidance, sandbox evidence plan and end-to-end architecture diagram.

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
- Package is private and version 0.0.0; publication remains deliberately disabled.
- Package manifest has a single ESM entry point, declaration output, `dist`/README/licence allowlist and no runtime dependency beyond Zod.
- CI now runs `npm pack --dry-run --json` after build to inspect the exact package file set without publishing.

## Findings

### PRD-001 — Callback authenticity is unresolved

**Severity:** Critical  
**Evidence:** NCQ-006 and NCQ-017 remain open. Public documentation reviewed does not define a verifiable callback signature/MAC, shared secret, source validation or equivalent authenticity control.

**Impact:** A syntactically valid forged callback could otherwise be mistaken for payment evidence.

**Disposition:** Block callback-driven financial state transitions and production claims. Do not implement a guessed verification helper. Obtain authoritative Netcash guidance and controlled evidence. If no mechanism exists, the product integration needs a separately designed compensating verification process.

### PRD-002 — Callback delivery/replay semantics are unresolved

**Severity:** High  
**Evidence:** NCQ-007–010 and NCQ-015–017 remain open.

**Impact:** A consumer cannot safely infer exactly-once delivery, event ordering, retry behaviour or acknowledgement semantics.

**Disposition:** Keep parser-only. Consumer applications must implement durable receipt and idempotent processing appropriate to their own state model; the SDK must not claim provider delivery guarantees.

### PRD-003 — No sandbox contract evidence for implemented operations

**Severity:** High  
**Evidence:** Current test suite uses synthetic fixtures; no hosted checkout, QR-wallet or real Netcash callback was executed.

**Impact:** Unit tests prove SDK-local transformation behaviour, not Netcash interoperability.

**Disposition:** The controlled Test Mode plan is documented in `docs/security/sandbox-evidence-plan.md`. Execution requires a dedicated test merchant, current provider confirmation and owner-approved access. No live-money tests are authorised.

### PRD-004 — Pay Now form wire ambiguities remain open

**Severity:** High  
**Evidence:** NCQ-001–005.

**Impact:** Field casing, Budget, optionality, amount grammar and character handling may differ from assumptions in the conservative builder profile.

**Disposition:** Keep implementation profile explicit; obtain Netcash confirmation or controlled test evidence before release.

### PRD-005 — Dynamic QR provider decoding remains unverified

**Severity:** High  
**Evidence:** NCQ-012–014.

**Impact:** Standards-based URLSearchParams encoding and local round-trip tests do not prove Netcash accepts every encoded value or amount/reference shape.

**Disposition:** Keep QR builder pre-release; perform controlled compatibility tests only under the documented approved test plan.

### PRD-006 — Package publication is intentionally disabled

**Severity:** Release blocker (not a security defect)  
**Evidence:** package.json has `private=true` and version `0.0.0`.

**Impact:** npm publication is intentionally prevented.

**Disposition:** Preserve this guard until G4/G5 pass and owner explicitly authorises publication. CI now performs a non-publishing package dry run. Review the actual file list and exported entry point after that workflow completes. Do not enable publication as part of M009-S001.

### PRD-007 — Statement reconciliation is outside current scope

**Severity:** Informational scope boundary; not a P0 defect or G4 blocker  
**Evidence:** M008 assessment documented Netcash's Full Daily Statement as a potential accounting/reconciliation capability.

**Disposition:** Statement retrieval and reconciliation are explicitly excluded from this SDK. M008 records them only as potential future work, with no active roadmap item or implementation commitment. No statement client/parser, SOAP or NIF code is to be added under M009. Reconsideration requires a new explicit owner scope decision and separate design gate.

## Security boundary recommendations

1. Do not expose a `verifyNetcashNotification` API until a Netcash-confirmed mechanism exists.
2. Keep notification parsing separate from callback authenticity, correlation, merchant state transitions and fulfilment.
3. Enforce request body byte limits, content type, request timeout and ingress controls in the consuming HTTP adapter.
4. Treat Pay Now service-key form output as sensitive; it necessarily reaches the payer browser for the hosted POST, but must not be logged, placed in URLs or persisted in analytics.
5. Keep MerchantToken, SVK and Pay Now service key purpose-bound and separately configured.
6. Do not automatically retry a financial initiation after an ambiguous timeout.
7. Treat browser returns and QR URL generation as non-authoritative payment evidence.
8. Keep package private and do not publish while any operation is represented as production-ready without evidence.

## Current verification evidence

- Previous CI run `47684614695` passed.
- Previous Security run `47684614841` passed.
- Nix run `47684614763` passed on all three retained platforms: `x86_64-linux`, `aarch64-linux` and `aarch64-darwin`.
- `x86_64-darwin` was removed from the CI matrix due hosted runner resource availability; it remains a declared flake system. Historical M001/G0 evidence covers all four systems.
- A non-publishing package tarball inspection has now been added to CI; its first run and file list remain to be reviewed.
- These checks validate code/build/security hygiene, not Netcash interoperability.

## G4 disposition

**Blocked.** The critical callback authenticity gap and high-severity provider interoperability gaps remain. This is a documented external dependency, not a request for the owner to inspect individual source files. Next meaningful evidence must come from authoritative Netcash clarification and controlled Test Mode execution.

## M009-S001 progress

Completed: source/API audit, trust-boundary review, threat model, consumer integration guidance, architecture diagram, sandbox evidence plan, explicit P0 scope boundary, and CI package dry-run configuration.

Outstanding: inspect package dry-run output; obtain Netcash callback and wire-contract clarification; execute controlled sandbox cases; complete G4 evidence and G5 release checklist. No production-readiness claim is made.
