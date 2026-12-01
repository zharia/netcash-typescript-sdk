# Initial Project Specification 0.1.0

Purpose: production-grade, strongly typed TypeScript SDK for Netcash, initially Pay Now card, Instant EFT and Scan to Pay / QR. Provider-specific, not a generic payment abstraction.

P0: hosted Pay Now eCommerce form/redirect construction for card; Instant EFT through documented eCommerce flow; Scan to Pay QR URL construction; documented return/notify handling and validation where authenticity is specified; test-mode configuration and limitations.

Candidate extensions: payment requests, refunds, Vault/card tokenisation, recurring subscriptions, reconciliation/statements and selected NIWS operations. Each requires evidence, complexity/security assessment and owner approval. Candidate is not committed.

Exclusions: generic provider interface; orchestration platform; merchant portal automation; raw card data absent explicit approval; unsupported PCI claims; undocumented retry/signature/idempotency/status/settlement behaviour; cross-provider transactions.

Principles: exact wire fidelity; distinct wire/domain/public API layers; official docs and authorised tests as evidence; runtime validation; decimal-safe money; no unsafe financial retries; browser return is not payment confirmation; strict TypeScript/native ESM; injectable transport; synthetic deterministic tests; opt-in live tests; smallest architecture preserving real boundaries.

Protocol strategy: Pay Now eCommerce is documented as HTML form POST to Netcash-hosted page. Scan to Pay documents a QR URL. These are distinct, not JSON REST. NIWS is separately SOAP/WCF and considered only for justified operations.

Toolchain direction: Node LTS, pnpm, Nix, strict TypeScript and Zod, aligned with Sage One SDK. M001 pins exact versions and selects simplest viable structure; default one package.

For each operation capture official URL/access date, protocol, credential type, fields/constraints, encoding, response/callback/error semantics, test support and evidence class: documented, authorised-test observed, inferred or unknown.

No stable release until P0 contracts/tests complete; security/lifecycle reviews pass; critical/high defects closed; runtime/build/package/examples verified; docs, CI, dependency/secret scans and release provenance complete; owner accepts. Material changes require ADR and owner approval.
