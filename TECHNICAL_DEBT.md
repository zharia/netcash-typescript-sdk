# Technical Debt Register

| ID | Item | Impact | Resolution gate | Status |
|---|---|---|---|---|
| TD-001 | Generate and commit `pnpm-lock.yaml` with pinned pnpm 10.12.1 | Frozen installs must resolve identically | G0 | **Resolved** — frozen install passed; see [G0 evidence](milestones/M001/G0-EVIDENCE.md) |
| TD-002 | Generate and commit `flake.lock`; verify Nix environment | Nix inputs must be immutable and reproducible | G0 | **Resolved** — lock committed; flake and development shell passed on all four declared systems historically |
| TD-003 | Owner must confirm licence and approve the licence grant | Public reuse terms cannot be inferred | G0 | **Resolved** — owner selected Apache License 2.0; `LICENSE` and package SPDX metadata now declare `Apache-2.0` |
| TD-004 | Pin GitHub Actions to reviewed immutable commit SHAs | Mutable action tags weaken supply-chain reproducibility | G0 | **Resolved** — workflow actions pinned to verified full SHAs; Dependabot monitors updates |
| TD-005 | Confirm pinned Node/pnpm/tool versions and dependency compatibility through clean install and verify | Manifest pins alone do not prove the toolchain works together | G0 | **Resolved** — frozen install and full verification passed; exact Node/pnpm versions verified on all four Nix systems historically |
| TD-006 | Run dependency audit and secret scan; review findings | Security evidence required before G0 | G0 | **Resolved** — Zod and minimatch advisories remediated; moderate-threshold audit and Gitleaks passed; dependency review configured for PRs |

## Deferred service-extension debt

These entries are not active SDK defects or M009 release blockers. They document excluded capabilities and the evidence required if scope is reconsidered.

| ID | Item | Impact | Reconsideration gate | Status |
|---|---|---|---|---|
| TD-007 | No NIWS/WCF SOAP client or protocol-specific XML boundary | Excludes CreateInvoice, refunds, subscriptions, statements and other NIWS methods | Separate owner-approved scope and architecture decision | **Out of scope — no implementation commitment** |
| TD-008 | No NIF builder/parser, file-token polling or NIWS asynchronous lifecycle | Excludes batch billing/refunds and statement retrieval | Dedicated NIF contract and reliability design, if ever authorised | **Out of scope — no implementation commitment** |
| TD-009 | Netcash Statement transaction-code, fee, sign and settlement mapping not modelled | No statement-based reconciliation within this SDK | New owner decision and separate project/milestone | **Potential future work only — explicitly out of scope** |
| TD-010 | Refund rail coverage and refund state lifecycle differ across official pages | No refund support is offered | Netcash written confirmation and separate scope approval | **Out of scope** |
| TD-011 | Subscription Test Mode guidance conflicts between current eCommerce page and April 2026 newsletter | No subscription support is offered | Netcash clarification and separate scope approval | **Out of scope** |
| TD-012 | Tokenisation GUI/Vault request and response contract not sufficiently captured | No tokenisation/Vault support is offered | Full official specification, PCI scope assessment and separate scope approval | **Out of scope** |
| TD-013 | RequestTrace lookup authentication, schema and reliability remain incomplete | No RequestTrace helper is offered | Dedicated contract discovery and separate scope approval | **Out of scope** |

## Production assurance findings

| ID | Item | Impact | Resolution gate | Status |
|---|---|---|---|---|
| TD-014 | No controlled Netcash sandbox evidence for hosted form, QR URL or callbacks | Local unit tests do not establish provider interoperability | G4/G5 | Open |
| TD-015 | Package is private at version 0.0.0 and has no publication workflow | Release cannot be published accidentally; deliberate release preparation remains | G5/G6 | Intentional release guard |
| TD-016 | No callback authenticity mechanism established | Forged callback could be mistaken for payment evidence | G4 | Critical blocker |
| TD-017 | No SDK statement retrieval/parser | No authoritative local reconciliation ledger | Separate owner-approved scope decision | **Out of scope — no implementation commitment** |
