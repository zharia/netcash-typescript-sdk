# Scan to Pay — QR Initiation Contract

**Status:** Research-complete draft; not approved for implementation. **Evidence snapshot:** 2026-12-06.  
**Endpoint:** `https://paynow.netcash.co.za/Site/PayNowQR.aspx`  
**Protocol:** HTTPS URL with query parameters; merchant generates the QR image.

## Parameters

| Wire name | Required | Meaning | Constraints documented |
|---|---|---|---|
| `MerchantToken` | Yes | Merchant token (GUID) from Pay Now service in Netcash account | GUID; exact accepted textual form not specified |
| `M2` | Listed in parameter table/example | Software Vendor Key | ISVs use their issued SVK; non-ISV default is published |
| `Amount` | Yes | Invoice amount | Precision, bounds and decimal separator unspecified |
| `P2` | Yes | Unique invoice reference | Uniqueness explicit; max length/charset unspecified |
| `Extra1` | No | Extra data; identifies paypoint in cash-register enabled environments and is returned in statement | Constraints unspecified |
| `Extra2` | No | Extra data field 2 | Constraints unspecified |
| `Extra3` | No | Extra data field 3 | Constraints unspecified |

Synthetic example shape:
`https://paynow.netcash.co.za/Site/PayNowQR.aspx?MerchantToken={GUID}&P2={UNIQUE_REFERENCE}&Amount=1000.00&M2={SVK}&Extra1={OPTIONAL}&Extra2={OPTIONAL}&Extra3={OPTIONAL}`

Preserve documented parameter casing. Ordering is not specified.

## Credential separation

MerchantToken identifies merchant/paypoint context. M2 identifies software origin. Neither is the Pay Now eCommerce service key (m1) or Vault key. This is an ISV SDK: production onboarding must use the SVK issued to the software vendor after Netcash sign-off; do not hard-code the published non-ISV default.

## Static/offline QR

The guide describes a MerchantToken-only static QR failsafe for connectivity outages. It has no amount or unique invoice reference; feedback may arrive by email/SMS or be inspected in statements/mobile app. It is not the dynamic invoice QR and must not be represented as payment confirmation. Defer it from P0 pending explicit product decision and tested reconciliation.

## Notifications

The guide says email/SMS notifications follow Token setup. It also describes Notify URL callbacks and recommends Notify for real-time and delayed methods; Accept/Decline are synchronous payer-facing responses. A retry plan exists, but count, interval, timeout and acknowledgement are not published.

The QR-specific Notify field table lists TransactionAccepted, CardHolderIpAddr, Reference, Extra1–Extra3 and Amount. It omits RequestTrace and Method found in generic eCommerce tables. Do not assume those omitted fields always arrive.

## URL construction

The provider page does not define query encoding or reserved-character behaviour. A future SDK must use a standards-compliant query encoder rather than concatenate caller strings; this is an SDK safety requirement, not a verified Netcash decoding guarantee. Contract tests must cover spaces, ampersands, plus, percent and non-ASCII before compatibility is claimed.

See [synthetic QR fixture](fixtures/scan-to-pay-url.json).

Source: [Pay Now — Scan to Pay](https://api.netcash.co.za/inbound-payments/pay-now/scan-to-pay/).

Open: M2 mandatory status; amount precision/range; P2 length/charset; optional-field constraints; encoding/decoding; callback configuration (Token setup vs Pay Now Notify URL); callback schema/auth/replay/retry; live-only wallet tests.
