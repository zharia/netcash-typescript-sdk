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

These are deliberate exact pins, not a claim that they are the latest releases. Upgrade deliberately and verify compatibility. The pnpm version is pinned by packageManager and engines in package.json.

## Setup

```sh
pnpm install --frozen-lockfile
pnpm verify
pnpm audit --audit-level moderate
```

The committed pnpm-lock.yaml supports frozen installation. The committed flake.lock pins the Nixpkgs input. The Nix development shell provides Node.js 24 and uses Corepack to select pnpm 10.12.1 from the project manifest:

```sh
nix develop
corepack pnpm install --frozen-lockfile
corepack pnpm verify
```

## Platform verification

M001/G0 historically verified nix flake check and the exact Node.js/pnpm development toolchain on all four declared systems: x86_64-linux, aarch64-linux, x86_64-darwin and aarch64-darwin. See [M001 G0 evidence](../../milestones/M001/G0-EVIDENCE.md).

The ongoing GitHub Actions matrix now covers x86_64-linux, aarch64-linux and aarch64-darwin. The x86_64-darwin job was removed because hosted-runner resource availability made it impractically slow. This changes CI coverage, not the Nix flake's declared systems or the historical M001 result. Do not claim current-head x86_64-darwin verification unless it is run separately.

On the latest workflow run, both Linux jobs passed and the aarch64-darwin job remained queued. A queued job is not counted as a pass.

## Scripts

- pnpm format / pnpm format:check
- pnpm lint
- pnpm typecheck
- pnpm test — runtime tests consume the built dist package; run pnpm build first when invoking this script independently.
- pnpm build
- pnpm audit
- pnpm verify: aggregate mandatory checks in order, including build before runtime tests.

No live Netcash credentials are required for these checks.
