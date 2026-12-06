# M001 — Bootstrap and Governance

Status: **Engineering implementation and verification complete. G0 awaits the project owner's licence decision and formal acceptance.**

## Completed

- Repository constitution, project charter, architecture, ontology, source register, quality and security documentation.
- Strict TypeScript/native ESM package scaffold and exact direct dependency pins.
- Generated and committed pnpm and Nix lockfiles.
- Immutable SHA pins for workflow actions.
- CI and security automation, Dependabot, issue/PR templates and agent governance.
- Successful clean frozen install, full `pnpm verify`, moderate-threshold dependency audit and Gitleaks scan.
- Nix flake and development shell verified on x86_64-linux, aarch64-linux, x86_64-darwin and aarch64-darwin.
- Resolved Zod and minimatch security advisories.

See [G0 verification evidence](G0-EVIDENCE.md) and [technical debt register](../../TECHNICAL_DEBT.md).

## Remaining G0 acceptance

1. Owner explicitly selects and approves the project licence. No licence is inferred or added; package remains `UNLICENSED`.
2. Owner reviews the evidence and explicitly accepts G0.

Dependency Review is configured for future pull requests; enable GitHub's Dependency Graph in repository settings for that check. No PR is currently open, so the PR-specific action has not yet run.

M002 cannot start until G0 is formally accepted. No Netcash endpoint implementation is authorised by completion of the bootstrap scaffold alone.
