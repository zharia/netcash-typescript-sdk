# API Coverage Matrix

Core SDK primitives are implemented and verified. Provider payment operations remain in implementation or blocked by missing provider evidence; M002 contract discovery is complete at documentation-evidence level, while sandbox verification and critical security details remain outstanding.

| Capability | Protocol | Discovery | Contract artifact | Implementation | Tests / evidence | Release |
|---|---|---|---|---|---|---|
| Core errors, validation, exact ZAR amount and credential brands | TypeScript package API | M003 design accepted | Public API design | Implemented | Runtime and compile-time tests; CI/security passed | Internal foundation only |
| Pay Now eCommerce form | HTML form POST | Complete from official docs | Draft plus M005 conservative profile | Implemented — pure form builder | Synthetic fixture and deterministic runtime/type tests; no sandbox run | Blocked pending sandbox and unresolved provider/security evidence |
| Card hosted checkout | Pay Now eCommerce | Complete from official docs | Draft complete | Form builder supports hosted card option | No sandbox run; merchant option configuration-dependent | Blocked pending sandbox evidence |
| Instant EFT hosted checkout | Pay Now eCommerce | Complete with method-code drift | Draft complete | Form builder supports enabled hosted methods; SDK does not select a rail | No sandbox run; method availability account-dependent | Blocked pending sandbox evidence |
| Scan to Pay dynamic QR URL | HTTPS URL construction | Complete from official docs | Draft plus M006 conservative profile | Implemented — pure URL builder | Deterministic tests cover required/optional fields and reserved/non-ASCII round-tripping; no sandbox run | Blocked pending compatibility and sandbox evidence |
| Static/offline QR | MerchantToken-only QR URL | Identified | Deferred | Not started | No reconciliation test | Out of P0 |
| Notify parsing | Form-urlencoded callback | Field inventory complete; schema drift remains | Draft plus M007 parser profile | Implemented — syntax parser only | 7 parser tests; duplicate/unknown preservation, strict decoding and safe errors; no sandbox callback | Blocked pending authenticity and lifecycle evidence |
| Accept/Decline/Redirect | Form-urlencoded browser POST | Complete from official docs | Draft complete | Parser accepts the same envelope syntax; no trust semantics | Syntax parser only; browser returns never payment proof | Blocked |
| RequestTrace status lookup | HTTP GET returning JSON | Identified | Incomplete | Not started | No auth/error schema verification | Candidate |
| Payment request | Pay Now / NIWS | Candidate | Not started | Out of scope | N/A | Not committed |
| Refunds | Pay Now NIWS | Candidate | Not started | Out of scope | N/A | Not committed |
| Tokenisation | Vault | Candidate | Not started | Out of scope | N/A | Not committed |
| Subscriptions | Pay Now NIWS | Candidate | Not started | Out of scope | N/A | Not committed |
| Reconciliation | Statements/reports | Candidate | Not started | Out of scope | N/A | Not committed |

Discovery, contract, implementation, tests and release are distinct. A documented example is not a verified integration test.
