# Development Environment

## Exact tool versions

| Tool | Pin |
|---|---:|
| Node.js | 24.18.0 |
| pnpm | 10.12.1 |
| TypeScript | 5.8.3 |
| Zod | 4.6.6 |
| ESLint | 9.28.0 |
| typescript-eslint | 8.74.0 |
| Prettier | 3.5.3 |
| @types/node | 24.0.10 |

These are deliberate exact pins, not a claim that they are the latest releases. Upgrade deliberately and verify compatibility. The pnpm version is pinned by `packageManager` and `engines` in `package.json`.

## Setup

With the pinned Node.js and pnpm versions installed:

```sh
pnpm install --frozen-lockfile
pnpm verify
pnpm audit --audit-level moderate
```

The committed `pnpm-lock.yaml` supports frozen installation. The committed `flake.lock` pins the Nixpkgs input. The Nix development shell provides Node.js 24 and uses Corepack to select pnpm 10.12.1 from the project manifest:

```sh
nix develop
corepack pnpm install --frozen-lockfile
corepack pnpm verify
```

The Linux x86_64 environment has passed the frozen install, full verification, high-severity dependency audit, Nix flake check and Nix development-shell checks. Other declared Nix systems still require validation; see [M001 G0 evidence](../../milestones/M001/G0-EVIDENCE.md).

## Scripts

- `pnpm format` / `pnpm format:check`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm build`
- `pnpm audit`
- `pnpm verify`: aggregate mandatory checks

No live Netcash credentials are required for these checks.
