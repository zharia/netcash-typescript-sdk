# Netcash TypeScript SDK

A production-oriented, strongly typed TypeScript SDK for selected Netcash payment services in South Africa. The initial scope prioritises Pay Now card payments, Instant EFT and Scan to Pay / QR integrations.

> **Project status: M001 engineering foundation complete; formal G0 acceptance pending.** The repository includes its pinned dependency and Nix locks, reproducible development environment, CI/security workflows and verification evidence. Apache License 2.0 has been selected and applied. No payment operation is production-ready.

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

The repository foundation is implemented under [M001](milestones/M001/README.md). M001 engineering checks have passed; formal G0 acceptance remains an owner-controlled gate. M002 API contract work remains blocked until that acceptance is explicit. Do not implement undocumented behaviour.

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
- [G0 verification evidence](milestones/M001/G0-EVIDENCE.md)

## Independence and trademarks

This is an independent community SDK. It is not an official Netcash product and is not affiliated with, endorsed by or sponsored by Netcash. Netcash and related marks belong to their respective owners. The SDK's purpose is to integrate with documented Netcash services.

## Licence

This project is licensed under the [Apache License, Version 2.0](LICENSE).
