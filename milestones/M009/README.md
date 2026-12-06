# M009 — Security and Production Assurance

**Status:** In progress — M009-S001 readiness audit  
**Prerequisites:** M005–M008 accepted  
**Branch:** development

## Objective

Determine whether the implemented P0 surfaces are safe and sufficiently evidenced for a production release candidate. M009 is an assurance milestone, not permission to relax unresolved provider-contract controls or expand product scope.

## Current evidence

- [Production readiness audit](../../docs/security/production-readiness-audit.md)
- [P0 threat model](../../docs/security/threat-model.md)
- [Consumer integration guidance](../../docs/security/consumer-integration.md)
- [Sandbox evidence plan](../../docs/security/sandbox-evidence-plan.md)
- [Netcash clarification dossier — prepared, not submitted](../../docs/security/netcash-clarification-dossier.md)
- [Post-merge verification](POST-MERGE-VERIFICATION.md)
- [G4 review — blocked](G4-REVIEW.md)
- [G5 release-candidate checklist — draft](G5-RELEASE-CHECKLIST.md)
- [Known API limitations](../../docs/api/known-limitations.md)
- [Technical debt register](../../TECHNICAL_DEBT.md)

## Scope

- Security review of credentials, sensitive form output, parser boundaries and mutation semantics.
- Provider contract unknowns and sandbox compatibility evidence.
- Build/package contents, exports, provenance, licence, versioning and publication workflow.
- Consumer integration guidance, examples, support boundaries and release artefacts.
- CI, dependency, secret-scan and Nix environment evidence.
- G4 security review and G5 release-candidate preparation.

## Current disposition

The SDK is **not production-ready**. The current code consists of pure builders and a syntax-only notification parser. No live Netcash transaction or callback has been tested. Critical callback authenticity and provider interoperability questions remain unresolved.

The PR #8 merge into main is complete. Post-merge CI and Security workflows passed on merge commit `c523b9aa8768bf4a14969f099f40fcbfc72ab63c`. Development has been fast-forwarded to that commit. See the post-merge verification record for exact evidence and the Dependency Review push-event skip.

The package is deliberately marked private and version 0.0.0. Do not enable publication until the G4/G5 gates are passed and owner release approval is recorded.

## Hard blockers

- NCQ-006/017: callback authenticity and QR callback authenticity are not established.
- NCQ-007/008: callback acknowledgement, retry, duplicate/replay and ordering semantics are incomplete.
- NCQ-001/002/003: form casing, Budget and optional field discrepancies.
- NCQ-004/005/012/013/014: amount/character/QR wire constraints and provider URL decoding.
- NCQ-011: payment method catalogue drift.
- No controlled sandbox evidence for the hosted form, dynamic QR or callbacks.

## Explicit scope exclusions

Statement retrieval and reconciliation are outside this SDK's scope. M008 identified them as potential future work only; there is no active implementation plan or commitment. NIWS SOAP/WCF, NIF, refunds, payment requests, subscriptions and tokenisation/Vault are likewise excluded unless separately authorised.

## Assurance workstreams

1. **Security:** threat model, credential redaction, callback trust boundary, input size/content-type guidance, no blind mutation retries.
2. **Compatibility:** merchant-controlled Test Mode and test-account procedure; field/encoding and QR wallet compatibility evidence.
3. **Package:** export map, package contents, provenance, licence, versioning, publish workflow and dry-run inspection.
4. **Documentation:** safe integration guidance, explicit consumer responsibilities, no production claims.
5. **Release:** clean CI, security scans, supported runner matrix, release notes and rollback/withdrawal plan.

## Exit criteria

- [ ] No critical/high security findings remain unresolved without explicit documented exception.
- [ ] Callback authenticity and lifecycle limitations have a safe, enforceable integration boundary.
- [ ] Sandbox compatibility evidence exists for every released operation, or the operation is explicitly excluded from the release.
- [x] Package contents and public API reviewed; CI dry-run manifest inspected.
- [ ] Publication remains disabled until owner authorises G5/G6.
- [x] G4 review and G5 release-candidate checklist prepared; G4 remains blocked and G5 is draft only.
- [x] Post-merge CI and Security checks passed on main; development synchronised.
- [x] Netcash clarification dossier prepared; submission and provider response remain outstanding.
