# M001 — Bootstrap and Governance

Status: **Implementation and Linux verification complete; G0 acceptance remains blocked by explicit owner and cross-platform conditions.**

Workstreams: repository conventions/licence; pinned Node/pnpm/Nix/toolchain; package/build/test/lint/typecheck/verify scripts; CI with frozen install and security scans; agent governance/templates; docs navigation and technical debt.

## Completed

- Repository constitution, project charter, architecture, ontology, source register, quality and security documentation.
- Strict TypeScript/native ESM package scaffold and exact direct dependency pins.
- Generated and committed pnpm and Nix lockfiles.
- Immutable SHA pins for workflow actions.
- CI and security automation, Dependabot, issue/PR templates and agent governance.
- Successful clean frozen install, full `pnpm verify`, high-severity dependency audit, Nix flake check and Nix development-shell checks on x86_64-linux.

See [G0 verification evidence](G0-EVIDENCE.md) and [technical debt register](../../TECHNICAL_DEBT.md).

## Remaining G0 acceptance

1. Owner explicitly selects and approves the project licence. No licence is inferred or added; package remains `UNLICENSED`.
2. Verify Nix shell support on the other declared systems (aarch64-linux, x86_64-darwin, aarch64-darwin), or narrow the declared support matrix.
3. Retain successful Gitleaks and development dependency-review results after the final changes.
4. Owner reviews the evidence and explicitly accepts G0.

M002 cannot start until G0 passes. No Netcash endpoint implementation is authorised by completion of the bootstrap scaffold alone.
