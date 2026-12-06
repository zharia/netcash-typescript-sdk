# API Coverage Matrix

Core SDK primitives are implemented and verified. Provider payment operations remain blocked from production use by missing sandbox and security evidence. M002 contract discovery is complete at documentation-evidence level; unresolved provider constraints remain explicit.

| Capability | Protocol | Discovery | Contract artifact | Implementation | Tests / evidence | Release |
|---|---|---|---|---|---|---|
| Core errors, validation, exact ZAR amount and credential brands | TypeScript package API | M003 design accepted | Public API design | Implemented | Runtime and compile-time tests; CI/security passed | Internal foundation only |
| Pay Now eCommerce form | HTML form POST | Complete from official docs | M005 conservative profile | Implemented — pure form builder | Synthetic fixture and deterministic runtime/type tests; no sandbox run | Blocked pending sandbox and unresolved provider/security evidence |
| Card hosted checkout | Pay Now eCommerce | Complete from official docs | M005 profile | Form builder supports hosted card option | No sandbox run; merchant option configuration-dependent | Blocked pending sandbox evidence |
| Instant EFT hosted checkout | Pay Now eCommerce | Complete with method-code drift | M005 profile | Form builder supports enabled hosted methods; SDK does not select a rail | No sandbox run; method availability account-dependent | Blocked pending sandbox evidence |
| Scan to Pay dynamic QR URL | HTTPS URL construction | Complete from official docs | M006 conservative profile | Implemented — pure URL builder | Deterministic tests cover required/optional fields and reserved/non-ASCII round-tripping; no sandbox run | Blocked pending compatibility and sandbox evidence |
| Notify parsing | Form-urlencoded callback | Field inventory complete; schema drift remains | M007 parser profile | Implemented — syntax parser only | 7 parser tests; duplicate/unknown preservation, strict decoding and safe errors; no sandbox callback | Blocked pending authenticity and lifecycle evidence |
| Accept/Decline/Redirect | Form-urlencoded browser POST | Complete from official docs | Notification lifecycle contract | Parser accepts envelope syntax only | Syntax parser only; browser returns never payment proof | Blocked |
| RequestTrace status lookup | HTTP GET returning JSON | Identified | Incomplete | Not started | No auth/error schema verification | Deferred |
| Statement reconciliation | NIWS_NIF SOAP + tab-delimited file | M008 assessment complete | Assessment only | Not started | No statement fixtures or transaction mapping | Highest-priority candidate; requires owner-approved design |
| Payment Requests / CreateInvoice | PayNow.svc SOAP/XML and NIWS_NIF | M008 assessment complete | Assessment only | Not started | No XSD pin or sandbox tests | Deferred |
| Refunds | PayNow.svc SOAP and NIWS_NIF | M008 assessment complete | Assessment only | Not started | Manual authorisation; rail discrepancy; no refund test | Deferred |
| Subscriptions | PayNow.svc SOAP + Pay Now fields | M008 assessment complete | Assessment only | Not started | Test Mode guidance conflict; lifecycle incomplete | Deferred |
| Tokenisation / Vault | CDN GUI / CCE web service | M008 assessment complete | Catalogue-level only | Not started | No complete request/response/token contract | Deferred outside P0 |
| Other NIWS domains | NIWS SOAP/NIF | Identified | Not applicable | Not started | Separate product domains | Excluded from this SDK |

Discovery, contract, implementation, tests and release are distinct. A documented example is not a verified integration test.
