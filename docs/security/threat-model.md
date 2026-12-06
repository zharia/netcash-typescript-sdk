# P0 Threat Model

**Scope:** SDK code and the consumer integration boundary for Pay Now eCommerce, dynamic Scan to Pay URL construction and Notify syntax parsing.

## Assets

- Merchant payment instructions and order references.
- Pay Now service key, Software Vendor Key and MerchantToken.
- Payer identity/contact metadata carried in optional fields.
- Callback bodies and provider transaction references.
- Merchant order/payment state and fulfilment decisions.

## Trust boundaries

1. Merchant configuration and secret manager → SDK input validation.
2. Merchant backend → payer browser via hosted checkout form output.
3. Payer browser → Netcash hosted payment page.
4. Netcash → merchant Notify HTTP endpoint.
5. Parsed callback fields → merchant persistence and payment-state policy.
6. Merchant application → logs, analytics, tracing and support tooling.

## Threats and controls

| Threat | Potential consequence | SDK control | Required consumer control / residual risk |
|---|---|---|---|
| Credential interchange | Wrong merchant/paypoint context | Purpose-specific branded credential types and runtime validators | Secret manager, least privilege, rotation and redaction |
| Credential leakage through checkout | Merchant credential copied from logs/telemetry | Pure builder; no logging | Service key necessarily reaches payer browser POST; protect output and never place it in URLs, static bundles or analytics |
| Malformed amount/input | Incorrect payment instruction | Exact decimal-string ZAR and boundary validation | Validate business limits and order amount against server-side order |
| HTML injection | Script execution in merchant checkout page | SDK returns data, not HTML | HTML-escape all values; use framework rendering and CSP |
| Forged Notify | Fraudulent fulfilment | Parser makes no authenticity claim | Critical unresolved: require Netcash-confirmed verification or separately approved compensating control |
| Replay/duplicate/reordered Notify | Duplicate fulfilment or state regression | Parser preserves duplicate pairs; no state machine | Durable receipt, idempotent processing, monotonic merchant state policy; provider semantics remain unknown |
| Oversized/malformed callback | Resource exhaustion or parser errors | Strict decoding and safe errors | Enforce byte limits before parsing, content type, timeouts and ingress rate controls |
| Browser-return spoofing | False paid state | No SDK payment-state transition | Never treat redirects as proof |
| Ambiguous initiation timeout | Duplicate payment attempt | No automatic retry | Mark outcome unknown/pending and use provider-confirmed recovery |
| QR query leakage | Credential/context exposure via telemetry | Fixed documented endpoint and URL encoding | Avoid logging QR URLs; restrict access and retention |
| Dependency/supply-chain compromise | Runtime compromise | Pinned dependencies/actions, audit, Gitleaks, CI | Review Dependabot updates and CI findings |

## Risk disposition

- **Critical, unresolved:** callback authenticity. No guessed verifier is permitted.
- **High, unresolved:** callback acknowledgement/replay/order semantics and provider interoperability evidence.
- **Controlled by design:** exact money, purpose-bound credentials, pure deterministic builders and no implicit network or mutation behaviour.
- **Consumer-owned:** HTTP ingress, HTML rendering, secret management, durable receipt, idempotency, state policy, fulfilment and operational monitoring.

This threat model is not a penetration test, PCI assessment or production security certification. See the [production readiness audit](production-readiness-audit.md).
