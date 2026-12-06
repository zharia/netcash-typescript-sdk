# Netcash TypeScript SDK

A production-oriented, strongly typed TypeScript SDK for selected Netcash payment services in South Africa. Initial scope prioritises Pay Now card payments, Instant EFT and Scan to Pay / QR.

> **Project status: M001–M008 accepted; M009 security and production assurance in progress.** No payment operation is production-ready.

## Architecture at a glance

The SDK is intentionally a small set of pure, protocol-specific transformations. It does not own merchant payment state, transport, fulfilment or settlement.

```mermaid
flowchart LR
  subgraph Merchant["Merchant application"]
    Order["Order / invoice"]
    Backend["Backend and secret manager"]
    Ingress["HTTPS Notify endpoint"]
    State["Merchant persistence and state policy"]
  end
  subgraph SDK["Netcash TypeScript SDK — P0"]
    Validate["Validation and exact ZAR"]
    Checkout["Hosted checkout form builder"]
    QR["Dynamic QR URL builder"]
    Parse["Notify syntax parser"]
  end
  subgraph Provider["Netcash"]
    Hosted["Hosted Pay Now page"]
    QRFlow["Scan to Pay"]
    Notify["Notify POST"]
  end
  Order --> Backend
  Backend --> Validate
  Validate --> Checkout
  Validate --> QR
  Checkout -->|"Payer browser form POST"| Hosted
  QR -->|"URL rendered as QR"| QRFlow
  Notify -->|"Untrusted form body"| Ingress
  Ingress --> Parse
  Parse -->|"Parsed fields; not authenticated"| State
  State --> Backend
  Backend --> State
```

See the [full system-context diagram and trust boundaries](docs/architecture/system-context.md).

## Project principles

- Model Netcash's documented services faithfully; this is a provider-specific SDK, not an abstract payment-provider interface.
- Treat official Netcash documentation, WSDLs, schemas and verified sandbox observations as contract evidence.
- Keep wire contracts distinct from ergonomic TypeScript APIs.
- Validate untrusted inputs and provider responses at boundaries.
- Preserve payment state distinctions; an accepted request is not proof of authorisation, processing or settlement.
- Never automatically retry a financial mutation unless Netcash documents safe idempotency for that operation and implementation proves it.
- Keep secrets, cardholder data and authentication material out of logs, fixtures and commits.

## Initial service scope

**P0 — included:** Pay Now eCommerce hosted form construction for card and Instant EFT, dynamic Scan to Pay URL construction, and syntax-only parsing of documented Notify form submissions.

**Explicitly out of scope:** refunds, payment requests, tokenisation, recurring payments, statement retrieval/reconciliation, NIWS/WCF SOAP, NIF batch processing and other Netcash product families. These require separate contract discovery, architecture and explicit scope approval.

**Potential future work only:** Statement reconciliation was identified during M008 as a potentially valuable extension. It is not part of this SDK's present scope, is not on the active implementation roadmap, and carries no commitment to implement it.

## Development status

M001 bootstrap and governance is accepted (G0). M002 official-document research and contract capture is accepted (G1). M003 ontology, architecture and public API design is accepted (G2). M004 core errors, validation, exact money and purpose-bound credentials are implemented and accepted. M005 Pay Now eCommerce form construction is implemented and G3 accepted. M006 dynamic Scan to Pay URL construction is implemented and G3 accepted. M007 duplicate-preserving notification parsing is implemented and G3 accepted. M008 additional-services assessment is accepted; no scope expansion was authorised. M009 security and production assurance is underway; G4 remains blocked by unresolved callback authenticity and absent Netcash sandbox evidence. No payment operation is production-ready.

See the [roadmap](milestones/roadmap.md), [M002 research](milestones/M002/README.md), [M003 design](milestones/M003/README.md) and [M009 assurance record](milestones/M009/README.md).

## Project tracking

The repository is the sole source of truth for project work, decisions, blockers, milestone gates and acceptance. GitHub Issues are not used. See the roadmap, milestone records, sprint records and technical debt register.

## Documentation

- [Project website and interactive API laboratory](https://zharia.github.io/netcash-typescript-sdk/)
- [Website source and local development](site/README.md)
- [Project charter](docs/project-charter.md)
- [Architecture overview](docs/architecture/overview.md)
- [System context and architecture diagram](docs/architecture/system-context.md)
- [Public API design](docs/architecture/public-api.md)
- [Domain ontology](docs/ontology/README.md)
- [Security requirements](docs/security/README.md)
- [P0 threat model](docs/security/threat-model.md)
- [Consumer integration guidance](docs/security/consumer-integration.md)
- [Sandbox evidence plan](docs/security/sandbox-evidence-plan.md)
- [Production readiness audit](docs/security/production-readiness-audit.md)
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
