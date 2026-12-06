# Netcash API Source Register

Research snapshot: 2026-12-06. Recheck official documentation when each sprint begins; pages may change independently of this snapshot.

| ID | Official source | URL | Relevance |
|---|---|---|---|
| NC-001 | Pay Now overview | https://api.netcash.co.za/inbound-payments/pay-now/ | Service family |
| NC-002 | Pay Now eCommerce | https://api.netcash.co.za/inbound-payments/pay-now/pay-now-ecommerce/ | Hosted payment, form fields, postbacks |
| NC-003 | Scan to Pay | https://api.netcash.co.za/inbound-payments/pay-now/scan-to-pay/ | QR/POS initiation and notifications |
| NC-004 | Web Service Methods | https://api.netcash.co.za/ws-methods/ | NIWS catalogue |
| NC-005 | NetConnector Setup | https://api.netcash.co.za/standard-integration/netconnector-setup/ | Credential distinctions and service setup |
| NC-006 | Pay Now Billing | https://api.netcash.co.za/inbound-payments/pay-now/billing/ | Batch/NIWS_NIF candidate |
| NC-007 | Subscription Update | https://api.netcash.co.za/inbound-payments/pay-now/subscription-update-service/ | Candidate extension |
| NC-008 | Help: Scan to Pay | https://help.netcash.co.za/docs/quick-start-guides/pay-now-solutions/scan-to-pay/ | Paypoint operations |
| NC-009 | Pay Now test/setup | https://api.netcash.co.za/inbound-payments/pay-now/toctest/ | Form POST/test setup |
| NC-010 | Pay Now Notify Response | https://api.netcash.co.za/inbound-payments/pay-now/notify-response/ | Notification field catalogue and conditional token fields |

## Evidence snapshot

Official Pay Now eCommerce documentation describes a hosted payment flow using an HTML form POST to the Pay Now page, not a JSON REST create-payment operation. It lists 3-D Secure cards, Instant EFT, Bank EFT, retail and other enabled methods. The configured service key determines the Netcash account context and available payment options. The guide describes separate Notify, Accept, Decline and Redirect destinations.

The guide describes Notify as an asynchronous server post for transaction data/status, including delayed payment methods. It recommends Notify for reconciliation/system updates; Accept/Decline are synchronous payer-facing returns and do not cover all delayed outcomes. The notification uses `application/x-www-form-urlencoded` and documents fields including TransactionAccepted, RequestTrace, Reference, Extra1–Extra3, Amount and Method. Token-related fields are conditional. The complete schema, authenticity mechanism and retry/acknowledgement rules remain to be established in contract discovery.

Scan to Pay has a separate guide and URL construction flow. Its documentation identifies MerchantToken, M2 (software vendor key), Amount, P2 (reference) and optional extra fields. QR image rendering is not itself a Netcash payment API operation. The QR is an initiation channel; the actual payment method and final status are separate.

NetConnector documentation distinguishes Pay Now service key, Vault service key and Merchant Token. NIWS web services and NIWS_NIF exist but are not automatically P0.

## Evidence discipline

These sources are discovery evidence, not complete contracts. Capture exact constraints, encoding, casing, statuses, authenticity, acknowledgement, retry and test behaviour in `contracts/`. Do not treat search snippets as authoritative contract evidence. Store concise notes and synthetic fixtures, not wholesale copyrighted documentation.
