# Netcash TypeScript SDK

A production-oriented, strongly typed TypeScript SDK for selected Netcash payment services in South Africa. The initial scope prioritises Pay Now card payments, Instant EFT and Scan to Pay / QR integrations.

> **Project status: bootstrap and API discovery.** This repository is not yet a production payment integration. No payment operation should be used with live credentials until the relevant service contract, security controls, tests and release gates have been completed and explicitly accepted.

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

The repository bootstrap and project constitution are being established. The authoritative plan is in [`milestones/roadmap.md`](milestones/roadmap.md). Begin with M001 (governance and foundation), then M002 (Netcash contract discovery). Do not implement undocumented behaviour.

## Documentation

- [Project charter](docs/project-charter.md)
- [Architecture principles](docs/architecture/overview.md)
- [Domain ontology](docs/ontology/README.md)
- [Security requirements](docs/security/README.md)
- [Quality gates and guards](docs/quality/README.md)
- [Development workflow](docs/development/README.md)
- [Roadmap](milestones/roadmap.md)
- [AI agent instructions](AGENTS.md)
- [Netcash source register](docs/api/source-register.md)

## Independence and trademarks

This is an independent community SDK. It is not an official Netcash product and is not affiliated with, endorsed by or sponsored by Netcash. Netcash and related marks belong to their respective owners. The SDK's purpose is to integrate with documented Netcash services.

## Licence

Licence selection is pending project-owner confirmation. No licence grant is made by this bootstrap commit.
