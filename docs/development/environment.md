# Development Environment

## Exact tool versions

| Tool | Pin |
|---|---:|
| Node.js | 24.13.0 |
| pnpm | 10.12.1 |
| TypeScript | 5.8.3 |
| Zod | 3.25.67 |
| ESLint | 9.28.0 |
| typescript-eslint | 8.34.0 |
| Prettier | 3.5.3 |
| @types/node | 24.0.10 |

These are deliberate exact pins, not a claim that they are the latest releases. Upgrade deliberately and verify compatibility.

## Setup

Install the versions above, then:

```sh
pnpm install --frozen-lockfile
pnpm verify
```

The pnpm lockfile and Nix flake lock must be generated and committed using the pinned tools before G0 can be accepted. See `TECHNICAL_DEBT.md`.

## Scripts

- `pnpm format` / `pnpm format:check`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm build`
- `pnpm audit`
- `pnpm verify`: aggregate mandatory checks

No live Netcash credentials are required.
