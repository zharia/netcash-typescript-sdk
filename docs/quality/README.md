# Quality Gates and Guards

Gate = acceptance required to proceed. Guard = invariant throughout development. Check = verification activity. Review = authorised assessment.

Guards: no undocumented behaviour implemented as fact; no public operation without source traceability and tests; no automatic financial mutation retry without proven idempotency; no browser-return-only payment confirmation; no secrets/card data in logs/fixtures/commits; no floating-point money; no public any without exception; unknown statuses never coerced; live tests never default; no silent scope/ontology changes.

Gates:
- G0 Bootstrap: governance, pinned environment, CI and agent instructions accepted.
- G1 Contract discovery: P0 sources/contracts complete; unknowns explicit.
- G2 Architecture: protocol boundaries, ontology and public API approved.
- G3 Feature: schema, tests, docs and coverage accepted per operation.
- G4 Security: threat model, redaction, notification trust and mutation safety reviewed.
- G5 Release candidate: CI, runtime matrix, package artefacts and examples verified.
- G6 Production: owner acceptance, no critical/high defects, release evidence and rollback plan.

Verification layers: format, lint, strict typecheck, unit, contract, integration, type, security and opt-in live tests. Skipped is not passed. Credential exposure, false-positive success, duplicate mutation risk, incorrect amount/currency, unverified notification trust or undocumented wire behaviour blocks release.
