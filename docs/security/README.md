# Security Requirements

Credentials: Pay Now service keys, Vault service keys and Merchant Tokens have distinct purposes. Model distinctly. Load from secret management; never hard-code, log, commit or expose to browser bundles. The Pay Now service key is necessarily included in the hosted form POST returned to the payer's browser; treat that output as sensitive and never place it in URLs, static bundles, logs or analytics.

Card data: prefer Netcash-hosted flows. Do not collect/store PAN, CVV or sensitive authentication data unless a documented integration requires it and the owner approves a security review. Make no PCI DSS/SAQ claims; actual scope depends on merchant implementation.

Notifications: treat callbacks as untrusted. Establish whether signatures, shared secrets, source validation or verification operations exist. Do not invent verification. Validate documented fields; consuming applications must tolerate duplicate notifications. Browser redirects are not authoritative payment evidence.

Mutations: no blind retries after timeout/connection loss. Expose ambiguous outcomes and document recovery. Do not claim idempotency without evidence.

URLs: use fixed documented Netcash hosts; do not send credentials to arbitrary hosts. Encode parameters correctly while preserving wire requirements. Avoid logging credential-bearing QR URLs.

Testing: synthetic data by default. Live tests opt-in with dedicated credentials and explicit owner approval. Dependency, secret and licence scans required. Threat model and security review block production release.

See the [P0 threat model](threat-model.md), [consumer integration guidance](consumer-integration.md), [sandbox evidence plan](sandbox-evidence-plan.md) and [production readiness audit](production-readiness-audit.md).
