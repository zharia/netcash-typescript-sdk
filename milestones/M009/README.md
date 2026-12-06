# M009 — Security and Production Assurance

**Status:** In progress — M009-S001 readiness audit  
**Prerequisites:** M005–M008 accepted  
**Branch:** development

## Objective

Determine whether the implemented P0 surfaces are safe and sufficiently evidenced for a production release candidate. M009 is an assurance milestone, not permission to relax unresolved provider-contract controls.

## Current evidence

- [Production readiness audit](../../docs/security/production-readiness-audit.md)
- [Known API limitations](../../docs/api/known-limitations.md)
- [Technical debt register](../../TECHNICAL_DEBT.md)

## Scope

- Security review of credentials, sensitive form output, parser boundaries and mutation semantics.
- Provider contract unknowns and sandbox compatibility evidence.
- Build/package publication readiness.
- Documentation, examples, support boundaries and release artefacts.
- CI, dependency, secret-scan and Nix environment evidence.
- G4 security review and G5 release-candidate preparation.

## Current disposition

The SDK is **not production-ready**. The current code consists of pure builders and a syntax-only notification parser. No live Netcash transaction or callback has been tested. Critical callback authenticity and QR/form compatibility questions remain unresolved.

The package is deliberately marked private and version 0.0.0. Do not enable publication until the G4/G5 gates are passed and owner release approval is recorded.

## Known hard blockers

- NCQ-006/017: callback authenticity and QR callback authenticity.
- NCQ-007/008: callback acknowledgement, retry, duplicate/replay and ordering semantics.
- NCQ-001/002/003: form casing, Budget and optional field discrepancies.
- NCQ-004/005/012/013/014: money/character/QR wire constraints and provider URL decoding.
- NCQ-011: payment method catalogue drift.
- No controlled sandbox evidence for the hosted form, dynamic QR or callbacks.
- No full accounting ledger/reconciliation surface; Notify parsing is not a ledger.

## Assurance workstreams

1. **Security:** threat model, credential redaction, callback trust boundary, input size/content-type guidance, no blind mutation retries.
2. **Compatibility:** merchant-controlled Test Mode and test-account procedure; field/encoding and QR wallet compatibility evidence.
3. **Package:** export map, package contents, provenance, licence, versioning, publish workflow and dry-run inspection.
4. **Documentation:** safe integration examples, explicit consumer responsibilities, no production claims.
5. **Release:** clean CI, security scans, supported runner matrix, release notes and rollback/withdrawal plan.

## Exit criteria

- [ ] No critical/high security findings remain unresolved without explicit documented exception.
- [ ] Callback authenticity and lifecycle limitations have a safe, enforceable integration boundary.
- [ ] Sandbox compatibility evidence exists for every released operation, or the operation is explicitly excluded from the release.
- [ ] Package contents and public API are reviewed.
- [ ] Publication remains disabled until owner authorises G5/G6.
- [ ] G4 review evidence and G5 release-candidate checklist are complete.
