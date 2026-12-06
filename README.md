# Netcash TypeScript SDK

A production-oriented, strongly typed TypeScript SDK for selected Netcash payment services in South Africa. The initial scope prioritises Pay Now card payments, Instant EFT and Scan to Pay / QR integrations.

> **Project status: bootstrap implementation in progress.** The repository now contains the initial TypeScript package configuration, quality scripts, CI/security workflows and development environment definitions. G0 is not yet accepted: generated dependency/Nix locks, clean-checkout verification, CI evidence and owner licence confirmation remain outstanding. No payment operation is production-ready.

## Project principles

- Model Netcash's documented services faithfully; this is a provider-specific SDK, not an abstract payment-provider interface.
- Treat official Netcash documentation, WSDLs, schemas and verified sandbox observations as contract evidence.
- Keep wire contracts distinct from ergonomic TypeScript APIs.
- Validate untrusted inputs and provider responses at boundaries.
- Preserve payment state distinctions; an accepted request is not proof of authorisation, processing or settlement.
- Never automatically retry a financial mutation unless Netcash documents safe idempotency for that operation and the implementation proves it.
- Keep secrets, cardholder data and authentication material out of logs, fixtures, errors and commits.

## Initial service scope

**P0:** Pay Now eCommerce integration for card, Instant EFT and Scan to Pay / QR, including redirect/session construction and documented return/postback handling.

**Candidate extensions:** payment requests, refunds, tokenisation, recurring payments and reconciliation, only after contract discovery establishes that they can be added without compromising the core design. NIWS SOAP services and other Netcash product families are separately assessed; they are not presumed to belong in the initial package.

## Development status

The repository foundation is being implemented under [M001](milestones/M001/README.md). M002 API contract work remains gated on G0 acceptance. Do not implement undocumented behaviour.

## Documentation

- [Project charter](docs/project-charter.md)
- [Architecture principles](docs/architecture/overview.md)
- [Domain ontology](docs/ontology/README.md)
- [Security requirements](docs/security/README.md)
- [Quality gates and guards](docs/quality/README.md)
- [Development workflow](docs/development/README.md)
- [Pinned environment](docs/development/environment.md)
- [Roadmap](milestones/roadmap.md)
- [AI agent instructions](AGENTS.md)
- [Netcash source register](docs/api/source-register.md)
- [Technical debt register](TECHNICAL_DEBT.md)

## Independence and trademarks

This is an independent community SDK. It is not an official Netcash product and is not affiliated with, endorsed by or sponsored by Netcash. Netcash and related marks belong to their respective owners. The SDK's purpose is to integrate with documented Netcash services.

## Licence

Licence selection is pending project-owner confirmation. No licence grant is made by this bootstrap.
