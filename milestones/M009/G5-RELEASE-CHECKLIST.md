# M009 G5 — Release Candidate Preparation Checklist

**Status:** Draft checklist — not authorised for release  
**Branch:** development  
**Precondition:** G4 accepted; separate owner release approval still required.

This checklist prepares the eventual release candidate. It does not enable npm publication and does not imply that G4 has passed.

## Scope and product claims

- [ ] Release notes describe only the accepted P0 APIs.
- [ ] README, website and package metadata make pre-release status and limitations explicit.
- [ ] No unsupported production, PCI, settlement, callback-authenticity or idempotency claims.
- [ ] Statement reconciliation remains explicitly out of scope; no statement/SOAP/NIF capability is implied.
- [ ] All excluded service families remain excluded unless separately approved.

## Contract and security evidence

- [ ] G4 review accepted against the exact candidate commit.
- [ ] Callback authenticity mechanism is provider-confirmed and tested, or callback-driven state transitions are explicitly excluded.
- [ ] Callback acknowledgement, duplicate/replay and ordering behaviour is documented.
- [ ] Hosted checkout field casing, Budget, optionality, amount and character rules are confirmed.
- [ ] Dynamic QR compatibility and parameter constraints are confirmed.
- [ ] Sandbox evidence is complete for every operation included in the release.
- [ ] Threat model and consumer integration guidance reviewed and current.
- [ ] No critical/high security finding remains unresolved without a recorded, justified exception.

## Package and supply chain

- [x] Package dry-run executed in CI; 35-entry manifest inspected.
- [x] Export map targets exist in built package.
- [x] Package contains only intended runtime output, README, licence and manifest.
- [ ] Package name/ownership and registry publication policy confirmed.
- [ ] Stable semantic version selected only after owner authorisation.
- [ ] `private` guard remains until explicit release approval.
- [ ] Provenance/attestation and immutable build workflow designed.
- [ ] Dependency, licence and secret scans pass on candidate commit.
- [ ] Clean install from the packed artifact and consumer smoke test pass.

## Release operations

- [ ] Exact release commit and source tag identified.
- [ ] Changelog and migration/compatibility notes prepared.
- [ ] Registry publish command and permissions reviewed.
- [ ] Rollback, deprecation and compromised-release withdrawal procedure documented.
- [ ] Post-publication install and integrity verification performed.
- [ ] Owner explicitly authorises publication.

## Current disposition

**Not releasable.** G4 remains blocked by callback authenticity and provider interoperability evidence. The private package guard remains in force. This checklist is preparatory documentation only.
