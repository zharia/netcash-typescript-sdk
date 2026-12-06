# Technical Debt Register

| ID | Item | Impact | Resolution gate | Status |
|---|---|---|---|---|
| TD-001 | Generate and verify pnpm lockfile using pinned pnpm in a real clean checkout | Frozen installs and CI cannot be certified without a generated lockfile | G0 | Open |
| TD-002 | Generate and commit flake.lock from the chosen nixpkgs revision | Nix shell is not reproducible until input is locked | G0 | Open |
| TD-003 | Owner must confirm licence and approve the licence grant | Public reuse terms cannot be inferred | G0 | Blocked on owner |
| TD-004 | Configure Gitleaks action using an immutable verified action SHA | Supply-chain pinning | G0 | Open |
| TD-005 | Confirm Node 24.13.0 is available and appropriate for supported CI matrix | Runtime compatibility | G0 | Open |
