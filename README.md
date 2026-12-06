# Netcash TypeScript SDK

A production-oriented, strongly typed TypeScript SDK for selected Netcash payment services in South Africa. Initial scope prioritises Pay Now card payments, Instant EFT and Scan to Pay / QR.

> **Project status: M001–M008 accepted; M009 security and production assurance in progress.** No payment operation is production-ready.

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

**Candidate extensions:** payment requests, refunds, tokenisation, recurring payments and reconciliation only after contract discovery, complexity/security assessment and scope approval. NIWS SOAP services and other Netcash product families are separately assessed.

## Development status

M001 bootstrap and governance is accepted (G0). M002 official-document research and contract capture is accepted (G1). M003 ontology, architecture and public API design is accepted (G2). M004 core errors, validation, exact money and purpose-bound credentials are implemented and accepted after CI/security verification and review of the four-platform Nix evidence. M005 Pay Now eCommerce form construction is implemented and G3 accepted. M006 dynamic Scan to Pay URL construction is implemented and G3 accepted. M007 duplicate-preserving notification parsing is implemented and G3 accepted. M008 assessed additional Netcash services and recommended Statement reconciliation as the highest-value future candidate. No scope expansion is authorised. M009 production assurance is underway; G4 remains blocked by unresolved callback authenticity and absent Netcash sandbox evidence. Provider-document inconsistencies and unresolved callback security/QR constraints remain explicit. No payment operation is production-ready. See the [roadmap](milestones/roadmap.md), [M002 research](milestones/M002/README.md), [M003 design](milestones/M003/README.md) and [M004 implementation](milestones/M004/README.md).

## Project tracking

The repository is the sole source of truth for project work, decisions, blockers, milestone gates and acceptance. GitHub Issues are not used. See the roadmap, milestone records, sprint records and technical debt register.

## Documentation

- [Project website and interactive API laboratory](https://zharia.github.io/netcash-typescript-sdk/)
- [Website source and local development](site/README.md)

- [Project charter](docs/project-charter.md)
- [Architecture principles](docs/architecture/overview.md)
- [Public API design](docs/architecture/public-api.md)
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

This project is licensed under the Apache License, Version 2.0.
