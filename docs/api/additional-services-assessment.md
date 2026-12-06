# Additional Netcash Services — Assessment

**Evidence snapshot:** 2026-12-06  
**Assessment status:** Complete — M008 G3 passed  
**Implementation status:** No additional service implementation authorised  
**Scope baseline:** P0 remains Pay Now eCommerce card/Instant EFT and dynamic Scan to Pay QR.

## Executive disposition

The Netcash catalogue contains useful extensions, but most require a distinct NIWS/WCF SOAP integration layer, asynchronous NIF file handling, new credential roles, or materially higher financial/security obligations. They are not low-cost additions to the current pure builders.

Statement reconciliation was identified as a potentially valuable capability. **It is explicitly outside the scope of this SDK** and is recorded solely as potential future work. There is no active roadmap item, implementation plan or commitment. Payment requests, refunds, subscriptions, tokenisation and other service families are also excluded from the present SDK scope.

## Protocol architecture finding

Netcash's Programmers Guide describes its web services as WCF SOAP-based. NIWS_NIF is the asynchronous file-oriented entry point: requests use tab-delimited NIF, return a file token, and require polling or postback to retrieve results. Synchronous services return in-call responses but are generally single-item operations. Service keys are service-specific and authenticate the calling system.

This is a separate protocol family from the current Pay Now browser form POST and dynamic QR URL builders. It should not be smuggled into the existing pure API or represented by a generic JSON transport.

Sources: [Netcash Programmers Guide](https://api.netcash.co.za/netcash-programmers-guide-v2/), [Web Service Methods](https://api.netcash.co.za/ws-methods/).

## Assessment summary

| Service family | M008 finding | Current SDK disposition |
|---|---|---|
| Statement retrieval/reconciliation | Potentially useful authoritative daily ledger; requires Account Service Key, SOAP/NIF, polling and a separate transaction mapping model | **Out of scope; potential future work only** |
| Payment Requests / CreateInvoice | SOAP/XML/XSD, NIF batching, polling and distinct invoice lifecycle | Out of scope |
| Refunds | Manual authorisation, rail ambiguity, distinct amount encodings and duplicate/retry risks | Out of scope |
| Subscriptions | Complex recurring lifecycle and conflicting Test Mode guidance | Out of scope |
| Tokenisation / Vault | Incomplete lifecycle contract and elevated PCI/security boundary | Out of scope |
| RequestTrace lookup | Authentication/schema/reliability guarantees incomplete | Out of scope |
| Other NIWS product families | Separate financial and regulatory domains | Out of scope |

## Statement reconciliation — potential future work record

Netcash describes the Full Daily Statement as its comprehensive reconciliation source for all Netcash transactions. It is a tab-delimited file, available from 08:30 for the previous calendar day. Netcash recommends requesting and storing it daily. Interim Statements are available every 15 minutes for current-day operational monitoring; the Full Daily Statement remains the reconciliation/open-item allocation source.

The documented methods use an Account Service Key and NIWS_NIF request/retrieval lifecycle. Any future treatment would require separate discovery of transaction codes, sign conventions, fees, settlement dates, reversals/refunds, file-token polling and lossless parsing.

This note exists for traceability only. It does not authorise implementation, reserve a milestone, or imply that the feature belongs in this SDK. Reconsideration requires a new explicit scope decision and a separately approved design gate.

Source: [Netcash Statement](https://api.netcash.co.za/standard-integration/netcash-statement/).

## Gate outcome

M008 accepted research and prioritisation only. The current P0 scope remains unchanged. No NIWS/SOAP/NIF integration or other service extension is authorised. Keep protocol-specific distinctions visible and do not create a generic HTTP/JSON abstraction to disguise them.
