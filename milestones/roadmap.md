# Roadmap

Statuses: Proposed -> Ready -> In progress -> In review -> Accepted. Acceptance requires evidence and gate approval. Repository documentation is the sole project-tracking record; do not use GitHub Issues.

| ID | Milestone | Objective | Dependency | Status |
|---|---|---|---|---|
| M001 | Bootstrap and governance | Reproducible environment, CI, standards, agent governance | None | **Accepted — G0 signed off 2026-12-06** |
| M002 | Netcash API research | Authoritative Pay Now card/EFT/QR contracts and lifecycle | M001 | **Accepted — G1 signed off 2026-12-06** |
| M003 | Ontology and public API | Approve provider-specific model and ergonomic API | M002 G1 | **Accepted — G2 signed off 2026-12-06** |
| M004 | Core SDK infrastructure | Config, errors, validation, protocol helpers, build/test | M003 G2 | **Accepted — core infrastructure and verification complete 2026-12-06** |
| M005 | Pay Now eCommerce | Card and Instant EFT hosted form | M002-M004 | **Accepted — G3 passed 2026-12-06** |
| M006 | Scan to Pay / QR | QR URL builder and documented notify support | M002-M005 | **Accepted — G3 passed 2026-12-06** |
| M007 | Notifications and lifecycle | Safe callback parsing and guidance | M002-M006 | **Accepted — G3 passed 2026-12-06** |
| M008 | Additional services assessment | Evaluate requests, refunds, Vault, subscriptions, reconciliation | M002-M007 | **Accepted — assessment G3 passed 2026-12-06** |
| M009 | Security and production assurance | Hardening, compatibility, docs, release candidate | M005-M008 | **In progress — M009-S001; G4 blocked** |
| M010 | Production release | Publish stable package with evidence | M009 | Proposed |

## Scope baseline

P0 is limited to Pay Now eCommerce hosted form construction for card/Instant EFT, dynamic Scan to Pay URL construction, and syntax-only Notify parsing.

Statement reconciliation is **out of scope** for this SDK. M008 recorded it only as potential future work; it is not an active roadmap item, approved extension or implementation commitment. Any reconsideration requires a new explicit owner decision and separate scope/design gate. Other NIWS/SOAP/NIF services remain outside P0 as well.

M008 is an evaluation gate; reject extensions whose complexity or weak documentation outweigh value. P0 remains unchanged. Expansion requires assessment and owner-approved ADR.
