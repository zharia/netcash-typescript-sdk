# Netcash Sandbox Evidence Plan — M009

**Purpose:** Define controlled evidence needed to establish provider interoperability for P0. This is a plan, not a record of executed tests.

## Safety and prerequisites

- Use a dedicated Netcash test merchant/paypoint and test credentials.
- Confirm Test Mode in the merchant's NetConnector settings; the SDK cannot inspect this setting.
- Obtain current written Netcash guidance for the testable payment methods and callback behaviour.
- No live-money transaction, production credential, or live wallet test is authorised by this plan.
- Never store service keys, MerchantTokens, payer personal data or full credential-bearing URLs in the repository.
- Record date, environment, merchant-side configuration (redacted), SDK commit, test case, observed result, provider transaction reference (appropriately redacted) and evidence location.

## Evidence matrix

| Operation | Test case | Evidence to capture | Current status |
|---|---|---|---|
| Hosted card checkout | Valid test card; approved outcome | Browser form submission, Netcash response, Notify payload, merchant reference correlation | Not executed |
| Hosted card checkout | Declined test card | Decline UX and callback/notification behaviour | Not executed |
| Instant EFT | Each method explicitly confirmed as Test Mode supported | Redirect/return, asynchronous completion, Notify behaviour | Not executed |
| Hosted form contract | Case, Budget, optional fields, amount and character boundaries | Exact accepted/rejected provider behaviour and provider confirmation | Not executed |
| Dynamic QR | Test merchant QR URL and supported test wallet, if available | QR acceptance, payer flow, encoded parameter decoding and resulting evidence | Not executed |
| Notify | Valid and malformed form-urlencoded bodies | Exact payload shape, content type, acknowledgement, retries, duplicates and ordering | Not executed |
| Callback authenticity | Provider-specified verification procedure, if any | Official specification plus reproducible positive/negative verification tests | Blocked — mechanism undocumented |
| Test Mode scope | Method availability and limitations | Current written Netcash confirmation; resolve documentation conflicts | Open |

## Procedure

1. Obtain a dedicated test account and confirm Test Mode through NetConnector.
2. Ask Netcash to confirm the exact supported card and Instant EFT methods, and whether QR wallets can be exercised in Test Mode.
3. Obtain written answers for callback authenticity, acknowledgement response, retry policy, duplicate/replay handling and event ordering.
4. Run one case at a time; retain redacted request/response evidence and the exact SDK commit.
5. Repeat negative cases and encoding boundary cases without using production funds.
6. Compare observations with the documented wire profile and update the contract, limitation register and tests in the same change.
7. Have an independent reviewer assess evidence before G4 can be reconsidered.

## Acceptance rule

Synthetic fixtures and local unit tests are necessary but insufficient. An operation may only be included in a production release when its contract has authoritative documentation or controlled provider evidence, its security boundary is acceptable, and its merchant integration responsibilities are explicit. Any operation without that evidence must remain excluded from production claims.

## Outstanding provider questions

- Is there a documented callback signature, MAC, shared secret, source validation or other authenticity mechanism?
- What exact response acknowledges Notify, and what triggers retry?
- Are duplicate deliveries possible, and what are ordering/replay guarantees?
- Which payment methods are currently supported in Test Mode, including QR and subscriptions?
- Confirm eCommerce field casing, Budget requirement, optionality and accepted amount/character grammar.
- Confirm dynamic QR parameter decoding and accepted reference/amount constraints.
