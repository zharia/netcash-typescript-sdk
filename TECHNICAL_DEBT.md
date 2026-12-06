# Technical Debt Register

| ID | Item | Impact | Resolution gate | Status |
|---|---|---|---|---|
| TD-001 | Generate and commit `pnpm-lock.yaml` with pinned pnpm 10.12.1 | Frozen installs must resolve identically | G0 | **Resolved** — frozen install passed; see [G0 evidence](milestones/M001/G0-EVIDENCE.md) |
| TD-002 | Generate and commit `flake.lock`; verify Nix environment | Nix inputs must be immutable and reproducible | G0 | **Resolved** — lock committed; flake and development shell passed on all four declared systems |
| TD-003 | Owner must confirm licence and approve the licence grant | Public reuse terms cannot be inferred | G0 | **Resolved** — owner selected Apache License 2.0; `LICENSE` and package SPDX metadata now declare `Apache-2.0` |
| TD-004 | Pin GitHub Actions to reviewed immutable commit SHAs | Mutable action tags weaken supply-chain reproducibility | G0 | **Resolved** — workflow actions pinned to verified full SHAs; Dependabot monitors updates |
| TD-005 | Confirm pinned Node/pnpm/tool versions and dependency compatibility through clean install and verify | Manifest pins alone do not prove the toolchain works together | G0 | **Resolved** — frozen install and full verification passed; exact Node/pnpm versions verified on all four Nix systems |
| TD-006 | Run dependency audit and secret scan; review findings | Security evidence required before G0 | G0 | **Resolved** — Zod and minimatch advisories remediated; moderate-threshold audit and Gitleaks passed; dependency review configured for PRs |
