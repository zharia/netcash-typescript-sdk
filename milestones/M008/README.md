# M008 — Additional Services Assessment

**Status:** In progress — M008-S001
**Prerequisites:** M002 G1 through M007 G3 accepted
**Branch:** development

## Objective

Assess whether additional Netcash service families offer sufficient business value to justify their contract, implementation, security and operational complexity. This milestone is an evaluation, not an implementation authorisation.

## Candidate service families

- Payment requests / request-to-pay.
- Refunds and reversals.
- Vault / card tokenisation.
- Recurring payments and subscription management.
- Reconciliation, settlement reporting and transaction lookup.
- NIWS SOAP operations and merchant/account administration.

## Required assessment

For each candidate, record:

1. Business use cases and beneficiaries.
2. Official Netcash documentation and source quality.
3. Protocol and credential model, including NIWS account-service/SVK requirements.
4. Lifecycle semantics, failure modes, idempotency and reconciliation requirements.
5. Security/privacy obligations and PCI/payment-data exposure.
6. Test-mode/sandbox availability and what can be verified without live funds.
7. SDK surface area, dependency and maintenance cost.
8. Whether it belongs in this SDK or should remain an integration-specific application concern.

## Decision rules

- Do not infer API contracts from product marketing pages.
- Do not implement a candidate merely because a method or endpoint is documented.
- Prefer narrow, high-value services with authoritative schemas and testability.
- Reject or defer candidates whose lifecycle/security semantics are materially undocumented.
- Any expansion beyond P0 requires a documented decision and explicit owner approval.
- No generic payment-provider abstraction is introduced.

## Deliverables

- docs/api/additional-services-assessment.md
- Source-register additions for any new official sources.
- ADR or explicit defer/reject disposition for each candidate.
- Updated coverage matrix, technical debt and roadmap.
- G3 review evidence for the assessment outcome.

## Exit criteria

- [ ] Candidate service families assessed against the criteria.
- [ ] Official source references and evidence quality recorded.
- [ ] Include/defer/reject recommendation recorded per candidate.
- [ ] No unapproved implementation scope introduced.
- [ ] Documentation and CI/security checks pass.
