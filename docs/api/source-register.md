# Netcash API Source Register

Research snapshot: 2026-12-06. Official pages were re-opened during M002; pages may change independently. Claims below reflect the content reviewed on this date.

| ID | Official source | URL | Relevance |
|---|---|---|---|
| NC-001 | Pay Now overview | https://api.netcash.co.za/inbound-payments/pay-now/ | Service family and service split |
| NC-002 | Pay Now eCommerce | https://api.netcash.co.za/inbound-payments/pay-now/pay-now-ecommerce/ | Hosted form, fields, methods, test mode, callbacks |
| NC-003 | Scan to Pay | https://api.netcash.co.za/inbound-payments/pay-now/scan-to-pay/ | QR URL, Merchant Token, notification |
| NC-004 | Web Service Methods | https://api.netcash.co.za/ws-methods/ | NIWS catalogue; candidate services only |
| NC-005 | NetConnector Setup | https://api.netcash.co.za/standard-integration/netconnector-setup/ | Credential roles and NIWS validation |
| NC-006 | Pay Now Billing | https://api.netcash.co.za/inbound-payments/pay-now/billing/ | Candidate extension |
| NC-007 | Subscription Update | https://api.netcash.co.za/inbound-payments/pay-now/subscription-update-service/ | Candidate extension |
| NC-008 | Help: Scan to Pay | https://help.netcash.co.za/docs/quick-start-guides/pay-now-solutions/scan-to-pay/ | Paypoint operations |
| NC-009 | Pay Now TOC TEST | https://api.netcash.co.za/inbound-payments/pay-now/toctest/ | Form fields, callbacks, trace lookup, testing |
| NC-010 | Pay Now Notify Response | https://api.netcash.co.za/inbound-payments/pay-now/notify-response/ | Returned fields and method codes |
| NC-011 | Unpaid Code Descriptions | https://api.netcash.co.za/value-added-services/unpaid-codes/ | General unpaid/debit-order code catalogue; not a Pay Now decline enum |
| NC-012 | Single Line Pay Now Refund | https://api.netcash.co.za/inbound-payments/pay-now/card-single-line-refund/ | Synchronous refund request and manual authorisation |
| NC-013 | Batch Pay Now Refund | https://api.netcash.co.za/inbound-payments/pay-now/payment-refunds/ | NIF batch refund, load report and manual authorisation |
| NC-014 | Netcash API Change Log | https://api.netcash.co.za/changelog/ | Recent API change evidence, including refund additions |
| NC-015 | Netcash Statement | https://api.netcash.co.za/standard-integration/netcash-statement/ | Full daily and interim reconciliation statements |
| NC-016 | Netcash Programmers Guide | https://api.netcash.co.za/netcash-programmers-guide-v2/ | SOAP/NIWS/NIF protocols, service keys and polling/postbacks |
| NC-017 | April 2026 Netcash Newsletter | https://api.netcash.co.za/april-newsletter-2026/ | Refund rail expansion and subscription Test Mode update |

## Evidence snapshot

### Pay Now eCommerce (NC-002, NC-009)

- Browser HTML form POST to `https://paynow.netcash.co.za/site/paynow.aspx`; `target="_top"` recommended; iframe embedding discouraged.
- Mandatory TOC TEST fields: m1 (36 AN), m2 (36 AN), p2 (25 AN, unique/use once), p3 (50 AN), p4 (6.2 N, ZAR), Budget (1 AN; table Y/N, prose says compulsory Y), submit.
- HTML sample uses uppercase M1/M2 while table uses lowercase. Optional fields m4 (999), m5/m6 (50), m9 (100), m11 (10 N), m10 (100), m14 (1 N, 0/1), m15 (36). ECommerce optional-field table inconsistently marks several “Yes”; TOC TEST marks them “No”.
- Service key selects merchant account and enabled options. New service default R100 limit may hide card option above configured limit.
- Notify is asynchronous and recommended for reconciliation. Accept/Decline are payer-facing synchronous returns; delayed Bank EFT/Retail do not necessarily call them. Redirect can represent cancellation or pending non-real-time payment.
- Test Mode lists card, selected Instant EFT options, Visa Click to Pay, Payflex, 1Voucher and paymyway as testable; QR wallets, Bank EFT, SCode Retail and card subscriptions are listed live-only.

### Scan to Pay (NC-003)

- Dynamic QR URL base: `https://paynow.netcash.co.za/Site/PayNowQR.aspx`.
- Parameters: MerchantToken (GUID), M2 (SVK), Amount, P2 (unique reference), optional Extra1–Extra3.
- MerchantToken is merchant/paypoint context; M2 is software origin. Neither is Pay Now eCommerce m1.
- MerchantToken-only static/offline QR is a distinct failsafe, not a dynamic invoice QR.
- Notifications may be email/SMS per Token setup. Notify URL guidance and a retry plan exist; exact timing/count/acknowledgement are absent.

### Notifications and lifecycle (NC-002, NC-003, NC-009, NC-010)

- Notify/Accept/Decline/Redirect are form POSTs; Notify content type is `application/x-www-form-urlencoded`.
- Generic fields include TransactionAccepted, CardHolderIpAddr, RequestTrace, Reference, Extra1–Extra3, Amount and Method. Reason appears in Notify Response and Decline/Redirect tables but not consistently in Notify table.
- ccToken/ccHolder/ccMasked/ccExpiry are conditional on card payment, m14=1 and live mode; tokenisation excluded from P0.
- Method-code catalogues drift: code 4 label differs and code 8 appears only in Notify Response. Preserve raw method values; no closed enum.
- Reviewed pages do not specify callback authentication/signature, acknowledgement, retry count/interval, duplicate/replay semantics or replay window.
- TOC TEST documents a RequestTrace GET lookup returning JSON, but auth/schema/failure guarantees are incomplete.

### Credential context (NC-005)

NetConnector documentation describes Service Keys, recommends system-variable storage and validation at least every 24 hours and on login. NIWS_Partner ValidateServiceKey requires an Account Service and SVK. Not part of P0.

## Evidence discipline

These sources are discovery evidence, not proof of sandbox interoperability or complete security contracts. Exact constraints and source conflicts are captured in `contracts/` and `docs/api/known-limitations.md`. NC-011 is primarily an unpaid/debit-order code catalogue; do not conflate it with Pay Now checkout decline Reason values.
