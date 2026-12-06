# M009 G4 — Security and Production Assurance Review

**Status:** **Blocked — not accepted**  
**Branch:** development  
**Review basis:** M009-S001 audit, post-merge CI/Security evidence and current provider-contract record  
**Scope:** Current P0 only: hosted Pay Now form construction, dynamic Scan to Pay URL construction and Notify syntax parsing.

## Decision

G4 cannot pass on the evidence currently available. The SDK's local code and package hygiene are materially improved and post-merge CI/Security checks are green, but the critical callback authenticity gap and provider interoperability evidence gaps remain unresolved.

This is an evidence-based blocked gate, not an approval request for the owner to inspect routine implementation files.

## Gate findings

| Finding | Severity | Evidence required to reconsider | Current disposition |
|---|---|---|---|
| Callback authenticity unknown (PRD-001; NCQ-006/017) | Critical | Authoritative Netcash specification of verification mechanism plus positive and negative verification tests; or a separately assessed compensating process | **Blocked** |
| Callback acknowledgement/replay/order semantics unknown (PRD-002; NCQ-007–010, 015–017) | High | Written provider contract and reproducible delivery/duplicate/replay/ordering observations | **Blocked** |
| No hosted checkout / QR / callback sandbox evidence (PRD-003; TD-014) | High | Dedicated Test Mode account, redacted observations and repeatable test record for each included operation | **Blocked** |
| Pay Now form contract ambiguity (PRD-004; NCQ-001–005) | High | Written clarification or controlled tests for field casing, Budget, optionality, amount grammar and character repertoire | **Blocked** |
| Dynamic QR provider decoding unverified (PRD-005; NCQ-012–014) | High | Controlled QR test-wallet compatibility evidence and confirmed parameter constraints | **Blocked** |
| Package publication guard (PRD-006; TD-015) | Release control | Keep private/version 0.0.0 until separate owner release approval; dry-run contents already inspected | **Guard retained** |

## Controls verified

- Purpose-bound credential types and runtime validation.
- Exact decimal-string ZAR representation.
- Pure deterministic builders with fixed Netcash endpoints.
- Duplicate-preserving, strict syntax-only Notify parser.
- No callback verification claims, payment state machine, automatic retries or fulfilment logic.
- Consumer guidance defines server/browser boundaries, ingress controls and non-authoritative browser returns.
- P0 threat model and controlled sandbox evidence plan are documented.
- CI, dependency audit, Gitleaks and three-platform Nix verification evidence recorded.
- Package dry-run inspected; no publish action exists or was invoked.
- Post-merge CI [47686538901](https://github.com/zharia/netcash-typescript-sdk/actions/runs/47686538901) and Security [47686538883](https://github.com/zharia/netcash-typescript-sdk/actions/runs/47686538883) passed on main merge commit `c523b9aa8768bf4a14969f099f40fcbfc72ab63c`.
- A consolidated [Netcash clarification dossier](../../docs/security/netcash-clarification-dossier.md) is prepared but not yet submitted.

## Scope guard

Statement retrieval/reconciliation is outside this SDK's scope. It is recorded only as potential future work in M008 and the technical debt register. No SOAP, NIF, statement or other excluded service implementation is part of this gate.

## Reconsideration conditions

G4 may be reopened only when:
1. Netcash supplies authoritative callback authenticity and lifecycle guidance, or an independently reviewed alternative trust design is approved.
2. Controlled Test Mode evidence exists for each operation proposed for production release.
3. Wire-contract ambiguities are resolved or the affected operation is explicitly excluded from release.
4. Security and package review findings are updated against the exact candidate commit.
5. No critical/high finding remains silently waived.

Until then, retain the pre-release status and do not publish or describe any payment operation as production-ready.
