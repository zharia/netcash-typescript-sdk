# System Context and Runtime Architecture

The SDK is a provider-specific, deliberately small TypeScript library. It prepares Netcash Pay Now instructions and parses inbound notification syntax; it is not a payment orchestrator, merchant ledger or settlement authority.

```mermaid
flowchart LR
  subgraph Merchant["Merchant application (consumer-owned)"]
    Order["Order / invoice"]
    Config["Secret manager and merchant configuration"]
    Web["Backend / application server"]
    Ingress["HTTPS callback endpoint"]
    Store[("Merchant persistence")]
    Policy["Merchant payment-state policy"]
  end

  subgraph SDK["Netcash TypeScript SDK — P0"]
    Core["Core validation and exact ZAR"]
    Creds["Purpose-bound credentials"]
    Form["Pay Now hosted form builder"]
    QR["Dynamic Scan to Pay URL builder"]
    Parser["Notify syntax parser"]
  end

  subgraph Netcash["Netcash-hosted services"]
    Hosted["Pay Now hosted payment page"]
    QRService["Scan to Pay QR service / wallet flow"]
    Notify["Asynchronous Notify POST"]
  end

  Order --> Web
  Config --> Web
  Web --> Core
  Web --> Creds
  Core --> Form
  Creds --> Form
  Core --> QR
  Creds --> QR
  Form -->|"HTML form POST by payer browser"| Hosted
  QR -->|"QR URL rendered by merchant app"| QRService
  Hosted -->|"Browser return (not proof)"| Web
  Netcash --> Notify
  Notify -->|"Untrusted form-urlencoded POST"| Ingress
  Ingress --> Parser
  Parser -->|"Parsed fields; authenticity not established"| Policy
  Policy --> Store
  Web --> Store

  classDef sdk fill:#e8f1ff,stroke:#245a9b,color:#102b4c
  classDef external fill:#f4f4f4,stroke:#666,color:#222
  class Core,Creds,Form,QR,Parser sdk
  class Hosted,QRService,Notify external
```

## Trust and responsibility boundaries

| Boundary | SDK responsibility | Consumer responsibility |
|---|---|---|
| Checkout | Validate input; return fixed-host form descriptor | Render safely; submit via payer browser; protect form output from logs and analytics |
| QR | Validate input; return fixed-host QR URL | Render QR; handle payer experience; do not infer payment from QR creation |
| Notify | Parse syntax; preserve duplicates and unknown fields | Authenticate by a Netcash-confirmed mechanism if available; enforce ingress limits; persist evidence; handle replay/idempotency and state policy |
| Browser return | No payment-proof semantics | Treat as user-navigation information only |
| Settlement | No ledger or settlement claim | Use authoritative merchant/provider evidence and operational reconciliation |

## Deliberate omissions

No HTTP transport, webhook server, callback verification, payment state machine, retries, fulfilment, settlement ledger, statement retrieval, SOAP/WCF or NIF implementation is included in P0. Statement reconciliation is explicitly outside this SDK's scope; it is recorded only as potential future work.

See [architecture overview](overview.md), [consumer integration guidance](../security/consumer-integration.md) and [sandbox evidence plan](../security/sandbox-evidence-plan.md).
