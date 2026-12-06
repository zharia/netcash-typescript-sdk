# M001 — Bootstrap and Governance

Status: **ACCEPTED.** Engineering implementation, verification and owner sign-off are complete.

**G0 acceptance:** The project owner reviewed the M001 G0 verification evidence and explicitly accepted the work on 2026-12-06. Apache License 2.0 is approved and applied.

## Completed

- Repository constitution, project charter, architecture, ontology, source register, quality and security documentation.
- Strict TypeScript/native ESM package scaffold and exact direct dependency pins.
- Apache License 2.0 added as `LICENSE`; package metadata declares SPDX identifier `Apache-2.0`.
- Generated and committed pnpm and Nix lockfiles.
- Immutable SHA pins for workflow actions.
- CI and security automation, Dependabot, issue/PR templates and agent governance.
- Successful clean frozen install, full `pnpm verify`, moderate-threshold dependency audit and Gitleaks scan.
- Nix flake and development shell verified on x86_64-linux, aarch64-linux, x86_64-darwin and aarch64-darwin.
- Resolved Zod and minimatch security advisories.
- Owner reviewed the G0 evidence and formally accepted M001 on 2026-12-06.

See [G0 verification evidence](G0-EVIDENCE.md) and [technical debt register](../../TECHNICAL_DEBT.md).

## Post-acceptance notes

Dependency Review is configured for future pull requests. Enable GitHub's Dependency Graph in repository settings for that check. No PR was open at acceptance, so the PR-specific action had not yet run. This is recorded as an operational follow-up, not an outstanding M001 acceptance blocker.

## Gate disposition

**G0 is accepted. M002 is authorised to begin.** M002 starts with authoritative Netcash wire-contract research and evidence collection. This acceptance does not authorise undocumented payment behaviour or premature endpoint implementation.
