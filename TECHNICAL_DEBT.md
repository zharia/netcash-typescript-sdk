# Technical Debt Register

| ID | Item | Impact | Resolution gate | Status |
|---|---|---|---|---|
| TD-001 | Generate and commit pnpm lockfile using pinned pnpm 10.12.1 in a registry-connected clean environment | Frozen install and CI verification cannot pass until lockfile exists | G0 | Confirmed by CI; open |
| TD-002 | Generate and commit flake.lock from the selected nixpkgs revision | Nix shell is not reproducible until input is locked | G0 | Open |
| TD-003 | Owner must confirm licence and approve the licence grant | Public reuse terms cannot be inferred | G0 | Awaiting owner |
| TD-004 | Pin GitHub Actions to reviewed immutable commit SHAs | Mutable action tags weaken supply-chain reproducibility | G0 | Open |
| TD-005 | Confirm pinned Node/pnpm/tool versions and dependency compatibility through clean install and verify | Manifest pins alone do not prove the toolchain works together | G0 | Open |
| TD-006 | Run dependency audit and secret scan; review findings | Security evidence required before G0 | G0 | Workflows configured; results not yet reviewed |
