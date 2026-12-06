# Development Environment

## Required versions

| Tool | Pin | Source |
|---|---:|---|
| Node.js | 24.13.0 | `.nvmrc`, `package.json` engines |
| pnpm | 10.12.1 | `package.json` packageManager |
| TypeScript | 5.8.3 | `package.json` |
| Zod | 3.25.67 | `package.json` |
| ESLint | 9.28.0 | `package.json` |
| typescript-eslint | 8.34.0 | `package.json` |
| Prettier | 3.5.3 | `package.json` |

These are exact project pins, not a claim that they are the newest available releases. Upgrade them deliberately and verify the full matrix.

## Setup

Use Node 24.13.0 and pnpm 10.12.1. Then run:

```sh
pnpm install --frozen-lockfile
pnpm verify
```

The lockfile and Nix lock must be generated and checked in using the pinned tools before G0 can be accepted. See `TECHNICAL_DEBT.md`.

## Scripts

- `pnpm format` / `pnpm format:check`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm build`
- `pnpm audit`
- `pnpm verify`: mandatory local quality sequence

No live Netcash credentials are needed for these checks.
