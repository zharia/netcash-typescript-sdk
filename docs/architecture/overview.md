# Architecture Overview

Model Netcash's actual integration surfaces. Do not introduce a generic PaymentProvider interface. Keep implementation small until contract discovery establishes real boundaries.

Known patterns to verify in full: (1) Pay Now eCommerce: merchant backend constructs an HTML form POST to a Netcash-hosted page; not JSON REST. (2) Scan to Pay: construct documented QR endpoint URL with MerchantToken, software vendor key M2, Amount, unique reference P2 and optional Extra1-Extra3. (3) NIWS: separately documented SOAP/WCF services; add only selected justified operations.

Provisional logical modules: config, contracts, pay-now/ecommerce, pay-now/qr, notifications, errors, protocol-specific transport and optional niws. Logical boundaries do not mandate separate packages.

Keep payment intention/order, payment instruction, payment attempt, provider transaction, browser return, asynchronous notify/postback and settlement evidence distinct. Do not invent identifiers or states. Distinguish local validation, construction failure, transport failure, provider rejection, abandonment, pending/delayed outcome, notification validation failure and confirmed outcome. Exact mappings must be source-backed.

Material decisions go in docs/architecture/adr with context, evidence, alternatives, consequences and verification. No speculative event bus, state-machine framework, multi-provider abstraction or package decomposition.
