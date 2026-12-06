# Pay Now eCommerce — Wire Contract

**Status:** Research-complete wire-contract draft; M003 G2 authorises a conservative M005 implementation profile. Provider ambiguities remain open and are not silently resolved. **Evidence snapshot:** 2026-12-06.  
**Endpoint:** `https://paynow.netcash.co.za/site/paynow.aspx`  
**Protocol:** Browser-originated HTML form POST.

## Protocol

Netcash documents a hosted checkout flow: construct an HTML form and post it from the payer's browser to the endpoint above. Netcash recommends `target="_top"` and explicitly warns against iframe embedding. This is not a JSON REST create-payment request.

The Pay Now service key selects the receiving Netcash account and available payment options. Those options are configured in the merchant's NetConnector profile; the SDK cannot infer or enable them.

## Mandatory fields

The table follows the current TOC TEST page. AN/N are Netcash's alpha-numeric/numeric classifications. Character repertoire, Unicode policy, whitespace and exact numeric grammar are not defined.

| Wire name | Length / format | Type | Required | Meaning |
|---|---:|---|---|---|
| `m1` | 36 | AN | Yes | Pay Now service key |
| `m2` | 36 | AN | Yes | Software Vendor Key (SVK); ISVs use their issued key |
| `p2` | 25 | AN | Yes | Unique merchant reference; must only be used once |
| `p3` | 50 | AN | Yes | Goods/payment description |
| `p4` | 6.2 | N | Yes | Amount in ZAR |
| `Budget` | 1 | AN | Yes | Table says Y/N; prose says compulsory should be Y |
| `submit` | — | — | Yes | Submit button; example value is `PAY` |

**Casing discrepancy:** field table says `m1`/`m2`; HTML example uses `M1`/`M2`. Case sensitivity is not specified.  
**Budget discrepancy:** table says Y/N, example comment says compulsory Y. Fixture uses Y; do not expose N without confirmation.

## Optional fields

| Wire name | Length | Type | Meaning |
|---|---:|---|---|
| `m4` | 999 | AN | Extra1 returned in postbacks |
| `m5` | 50 | AN | Extra2 returned in postbacks |
| `m6` | 50 | AN | Extra3 returned in postbacks |
| `m9` | 100 | AN | Payer email |
| `m11` | 10 | N | Payer mobile |
| `m10` | 100 | AN | Opaque text appended to callback URLs as query data |
| `m14` | 1 | N | Card-token request flag 0/1; tokenisation excluded from P0 |
| `m15` | 36 | AN | Card token for subscription service; excluded from P0 |

The eCommerce page's optional-field table anomalously marks some fields “Yes”; TOC TEST explicitly marks them “No”. This contract follows the latter, clearer table while retaining the conflict as an open question. The TOC TEST sample also lists subscription fields m16–m20; these are excluded from P0.

## Methods and configuration

The hosted page presents payment methods enabled in NetConnector. The guide describes 3-D Secure card, Instant EFT, Bank EFT, retail and other options; availability is account/configuration-dependent. New services are documented with a default R100 transaction limit; card options may not display when the amount exceeds the configured limit.

## Returns

- **Accept:** payer browser return for successful synchronous flow.
- **Decline:** payer browser return for declined synchronous flow.
- **Redirect:** payer browser return after cancellation or selection of a non-real-time method; may represent pending Bank EFT/Retail.
- **Notify:** asynchronous server-to-server status/data post; recommended for reconciliation.

Delayed Bank EFT and Retail do not necessarily call Accept/Decline; Notify is used for their eventual outcomes. A browser return is not settlement evidence and must not trigger fulfilment alone.

## m10 behaviour

Netcash appends a question mark and the contents of m10 to configured callback URLs. Existing query parameters on those URLs are documented as unsupported and may produce invalid URLs. m10 is untrusted query data, not a signed state token. P0 should omit it by default.

## RequestTrace lookup

TOC TEST documents `https://ws.netcash.co.za/PayNow/TransactionStatus/Check?RequestTrace={RequestTrace}`, returning JSON fields including RequestTrace, Amount, TransactionAccepted, Reference and Reason. Authentication, complete schema, errors, rate limits and availability are unspecified. Candidate only; not P0.

## Synthetic fixture

See [pay-now-form-minimal.json](fixtures/pay-now-form-minimal.json). Placeholders only; never commit real keys.

## Sources and unresolved items

- [Pay Now eCommerce](https://api.netcash.co.za/inbound-payments/pay-now/pay-now-ecommerce/)
- [TOC TEST](https://api.netcash.co.za/inbound-payments/pay-now/toctest/)

Open: case sensitivity; p4 decimal grammar/range/rounding; accepted character set; Budget=N; conflicting optionality; provider validation errors; service-key validation lifecycle; controlled Instant EFT test.


## M005 conservative implementation profile

M003 G2 authorises implementation of the documented hosted form while retaining unresolved provider details as explicit constraints. M005 adopts this narrow profile:

- Emit uppercase M1 and M2, matching the official HTML sample and synthetic fixture. Do not emit both cases. NCQ-001 remains open.
- Emit Budget=Y; N is not exposed while NCQ-002 remains open.
- Map extra1, extra2, extra3, payerEmail and payerMobile to m4, m5, m6, m9 and m11 respectively.
- Exclude m10 (callback URL query mutation) and m14/m15 (tokenisation/subscription scope).
- Preserve the amount string verbatim. Do not infer provider numeric range, precision or rounding.
- Enforce documented maximum character counts at the SDK boundary, counting Unicode code points. This is a local input guard, not a claim about Netcash's byte encoding or accepted character repertoire; NCQ-005 remains open.
- Unique, single-use p2 references remain a caller-owned invariant.

This profile is an implementation choice within the accepted G2 design, not confirmation from Netcash that casing or encoding ambiguities have been resolved.
