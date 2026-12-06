# Roadmap

Statuses: Proposed -> Ready -> In progress -> In review -> Accepted. Acceptance requires evidence and gate approval. Repository documentation is the sole project-tracking record; do not use GitHub Issues.

| ID | Milestone | Objective | Dependency | Status |
|---|---|---|---|---|
| M001 | Bootstrap and governance | Reproducible environment, CI, standards, agent governance | None | **Accepted — G0 signed off 2026-12-06** |
| M002 | Netcash API research | Authoritative Pay Now card/EFT/QR contracts and lifecycle | M001 | **Research complete — G1 owner decision pending** |
| M003 | Ontology and public API | Approve provider-specific model and ergonomic API | M002 G1 | Blocked pending M002 G1 |
| M004 | Core SDK infrastructure | Config, errors, validation, protocol helpers, build/test | M001-M003 | Proposed |
| M005 | Pay Now eCommerce | Card and Instant EFT hosted form | M002-M004 | Proposed |
| M006 | Scan to Pay / QR | QR URL builder and documented notify support | M002-M004 | Proposed |
| M007 | Notifications and lifecycle | Safe callback parsing and guidance | M002-M006 | Proposed |
| M008 | Additional services assessment | Evaluate requests, refunds, Vault, subscriptions, reconciliation | M002-M007 | Proposed |
| M009 | Security and production assurance | Hardening, compatibility, docs, release candidate | M005-M008 | Proposed |
| M010 | Production release | Publish stable package with evidence | M009 | Proposed |

M008 is an evaluation gate; reject extensions whose complexity or weak documentation outweighs value. P0 remains card, Instant EFT and QR. Expansion requires assessment and owner-approved ADR.

**M002 exit note:** official-document discovery and draft contract capture are complete. The evidence package is awaiting the owner's G1 decision. No endpoint implementation is authorised until G1 is accepted and M003/M004 design gates are complete.
