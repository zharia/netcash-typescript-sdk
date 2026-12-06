# Netcash TypeScript SDK

A production-oriented, strongly typed TypeScript SDK for selected Netcash payment services in South Africa. The initial scope prioritises Pay Now card payments, Instant EFT and Scan to Pay / QR integrations.

> **Project status: M001 accepted; M002 G1 accepted; M003 design package prepared for G2.** No payment operation is production-ready.

## Project principles

- Model Netcash's documented services faithfully; this is a provider-specific SDK, not an abstract payment-provider interface.
- Treat official Netcash documentation, WSDLs, schemas and verified sandbox observations as contract evidence.
- Keep wire contracts distinct from ergonomic TypeScript APIs.
- Validate untrusted inputs and provider responses at boundaries.
- Preserve payment state distinctions; an accepted request is not proof of authorisation, processing or settlement.
- Never automatically retry a financial mutation unless Netcash documents safe idempotency for that operation and implementation proves it.
- Keep secrets, cardholder data and authentication material out of logs, fixtures and commits.

## Initial service scope

**P0:** Pay Now eCommerce for card, Instant EFT and Scan to Pay / QR, including redirect/session construction and documented return/postback handling.

**Candidate extensions:** payment requests, refunds, tokenisation, recurring payments and reconciliation only after contract discovery and scope approval. NIWS SOAP services and other Netcash product families are separately assessed.

## Development status

M001 bootstrap and governance was formally accepted. M002 official-document research and draft contract capture was accepted by the owner on 2026-12-06 (G1). M003 has produced an updated ontology, source-level architecture and proposed public API; its G2 design review is prepared. Research identified provider-document inconsistencies and unresolved callback security/QR constraints. No payment endpoints or SDK operations have been implemented. See the [M002 research report](milestones/M002/README.md), [M002 G1 decision](milestones/M002/G1-REVIEW.md) and [M003 design report](milestones/M003/README.md).

## Project tracking

The repository is the sole source of truth for project work, decisions, blockers, milestone gates and acceptance. GitHub Issues are not used. See the [roadmap](milestones/roadmap.md), milestone records, sprint records and [technical debt register](TECHNICAL_DEBT.md).

## Documentation

- [Project charter](docs/project-charter.md)
- [Architecture principles](docs/architecture/overview.md)
- [Proposed public API](docs/architecture/public-api.md)
- [Domain ontology](docs/ontology/README.md)
- [Security requirements](docs/security/README.md)
- [Quality gates and guards](docs/quality/README.md)
- [Development workflow](docs/development/README.md)
- [Pinned environment](docs/development/environment.md)
- [Roadmap](milestones/roadmap.md)
- [AI agent instructions](AGENTS.md)
- [Netcash source register](docs/api/source-register.md)
- [API coverage matrix](docs/api/coverage-matrix.md)
- [Known API limitations](docs/api/known-limitations.md)
- [Contract archive](contracts/README.md)
- [G0 verification evidence](milestones/M001/G0-EVIDENCE.md)

## Independence and trademarks

This is an independent community SDK. It is not an official Netcash product and is not affiliated with, endorsed by or sponsored by Netcash. Netcash and related marks belong to their respective owners.

## Licence

This project is licensed under the [Apache License, Version 2.0](LICENSE).
