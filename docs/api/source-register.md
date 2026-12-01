# Netcash API Source Register

Research snapshot: 2026-12-01. Recheck current docs when each sprint begins.

| ID | Official source | URL | Relevance |
|---|---|---|---|
| NC-001 | Pay Now overview | https://api.netcash.co.za/inbound-payments/pay-now/ | Service family |
| NC-002 | Pay Now eCommerce | https://api.netcash.co.za/inbound-payments/pay-now/pay-now-ecommerce/ | Hosted payment |
| NC-003 | Scan to Pay | https://api.netcash.co.za/inbound-payments/pay-now/scan-to-pay/ | QR/POS and notifications |
| NC-004 | Web Service Methods | https://api.netcash.co.za/ws-methods/ | NIWS catalogue |
| NC-005 | NetConnector Setup | https://api.netcash.co.za/standard-integration/netconnector-setup/ | Credential distinctions |
| NC-006 | Pay Now Billing | https://api.netcash.co.za/inbound-payments/pay-now/billing/ | Batch/NIWS_NIF |
| NC-007 | Subscription Update | https://api.netcash.co.za/inbound-payments/pay-now/subscription-update-service/ | Candidate extension |
| NC-008 | Help: Scan to Pay | https://help.netcash.co.za/docs/quick-start-guides/pay-now-solutions/scan-to-pay/ | Paypoint operations |
| NC-009 | Pay Now test/setup | https://api.netcash.co.za/inbound-payments/pay-now/toctest/ | Form POST/test setup |

Documented bootstrap observations: Pay Now eCommerce is hosted and supports 3-D Secure cards and Instant EFT among other methods. Its guide instructs an HTML form POST, not JSON REST. Scan to Pay has a separate guide; QR base URL is https://paynow.netcash.co.za/Site/PayNowQR.aspx with MerchantToken, M2 (software vendor key), Amount, P2 (unique reference), and optional Extra1-Extra3. Its guide says Notify is asynchronous and preferable for payment status including delayed methods; Accept/Decline are synchronous and less detailed. Netcash setup docs distinguish Pay Now service key, Vault service key and Merchant Token. NIWS SOAP/WCF and NIWS_NIF exist but are not automatically P0.

These are discovery leads, not complete contracts. Capture exact constraints, encoding, statuses, authenticity and testing. Search snippets are not contract evidence. Store concise notes and synthetic fixtures, not wholesale copyrighted documentation.
