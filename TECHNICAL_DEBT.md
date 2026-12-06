# Technical Debt Register

| ID | Item | Impact | Resolution gate | Status |
|---|---|---|---|---|
| TD-001 | Generate and commit `pnpm-lock.yaml` with pinned pnpm 10.12.1 | Frozen installs must resolve identically | G0 | **Resolved** — frozen install passed; see [G0 evidence](milestones/M001/G0-EVIDENCE.md) |
| TD-002 | Generate and commit `flake.lock`; verify Nix environment | Nix inputs must be immutable and reproducible | G0 | **Resolved** — lock committed; flake and development shell passed on all four declared systems |
| TD-003 | Owner must confirm licence and approve the licence grant | Public reuse terms cannot be inferred | G0 | **Resolved** — owner selected Apache License 2.0; `LICENSE` and package SPDX metadata now declare `Apache-2.0` |
| TD-004 | Pin GitHub Actions to reviewed immutable commit SHAs | Mutable action tags weaken supply-chain reproducibility | G0 | **Resolved** — workflow actions pinned to verified full SHAs; Dependabot monitors updates |
| TD-005 | Confirm pinned Node/pnpm/tool versions and dependency compatibility through clean install and verify | Manifest pins alone do not prove the toolchain works together | G0 | **Resolved** — frozen install and full verification passed; exact Node/pnpm versions verified on all four Nix systems |
| TD-006 | Run dependency audit and secret scan; review findings | Security evidence required before G0 | G0 | **Resolved** — Zod and minimatch advisories remediated; moderate-threshold audit and Gitleaks passed; dependency review configured for PRs |


## Deferred service-extension debt

| ID | Item | Impact | Resolution gate | Status |
|---|---|---|---|---|
| TD-007 | No NIWS/WCF SOAP client or protocol-specific XML boundary | Blocks CreateInvoice, refunds, subscriptions, statements and other NIWS methods | Separate owner-approved architecture milestone | Deferred — intentionally outside P0 |
| TD-008 | No NIF builder/parser, file-token polling or NIWS asynchronous lifecycle | Blocks batch billing/refunds and statement retrieval | Dedicated NIF contract and reliability design | Deferred |
| TD-009 | Netcash Statement transaction-code, fee, sign and settlement mapping not modelled | No authoritative local reconciliation ledger | Statement-reconciliation discovery and fixtures | Candidate — highest-priority extension |
| TD-010 | Refund rail coverage and refund state lifecycle differ across official pages | Risk of promising unsupported refund behaviour or treating request as settlement | Netcash written confirmation and controlled tests | Open |
| TD-011 | Subscription Test Mode guidance conflicts between current eCommerce page and April 2026 newsletter | Subscription sandbox strategy cannot be asserted | Netcash clarification and sandbox evidence | Open |
| TD-012 | Tokenisation GUI/Vault request and response contract not sufficiently captured | PCI/security boundary cannot be designed safely | Full official specification and PCI scope assessment | Deferred |
| TD-013 | RequestTrace lookup authentication, schema and reliability remain incomplete | Cannot use as authenticated payment evidence | Dedicated contract discovery | Open |


## Production assurance findings

| ID | Item | Impact | Resolution gate | Status |
|---|---|---|---|---|
| TD-014 | No controlled Netcash sandbox evidence for hosted form, QR URL or callbacks | Local unit tests do not establish provider interoperability | G4/G5 | Open |
| TD-015 | Package is private at version 0.0.0 and has no publication workflow | Release cannot be published accidentally; deliberate release preparation remains | G5/G6 | Intentional release guard |
| TD-016 | No callback authenticity mechanism established | Forged callback could be mistaken for payment evidence | G4 | Critical blocker |
| TD-017 | No SDK statement retrieval/parser | No authoritative local reconciliation ledger | Separate owner-approved module | Candidate |
