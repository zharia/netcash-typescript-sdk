# Technical Debt Register

| ID | Item | Impact | Resolution gate | Status |
|---|---|---|---|---|
| TD-001 | Generate and commit `pnpm-lock.yaml` with pinned pnpm 10.12.1 | Frozen installs must resolve identically | G0 | **Resolved** — frozen install passed; see [G0 evidence](milestones/M001/G0-EVIDENCE.md) |
| TD-002 | Generate and commit `flake.lock`; verify Nix environment | Nix inputs must be immutable and reproducible | G0 | **Partially resolved** — lock committed and x86_64-linux checks passed; other declared systems remain unverified |
| TD-003 | Owner must confirm licence and approve the licence grant | Public reuse terms cannot be inferred | G0 | **Awaiting explicit owner decision**; package remains `UNLICENSED` |
| TD-004 | Pin GitHub Actions to reviewed immutable commit SHAs | Mutable action tags weaken supply-chain reproducibility | G0 | **Resolved** — workflow actions pinned to verified full SHAs; Dependabot monitors updates |
| TD-005 | Confirm pinned Node/pnpm/tool versions and dependency compatibility through clean install and verify | Manifest pins alone do not prove the toolchain works together | G0 | **Resolved on x86_64-linux** — frozen install, full verify, Nix flake and dev-shell checks passed |
| TD-006 | Run dependency audit, dependency review and secret scan; resolve findings | Security evidence required before G0 | G0 | **Partially resolved** — Zod high-severity advisory remediated; high-level audit and Gitleaks passed; retain latest dependency-review evidence |
