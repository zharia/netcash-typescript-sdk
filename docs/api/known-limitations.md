# Known API Limitations and Open Questions

Unknown means insufficient evidence, not necessarily unsupported. Status as at 2026-12-06.

| ID | Question / discrepancy | Impact | Evidence required | Status |
|---|---|---|---|---|
| NCQ-001 | Form field casing: m1/m2 tables vs M1/M2 HTML samples | P0 interoperability | Controlled test / Netcash confirmation | Open |
| NCQ-002 | Budget table Y/N vs prose compulsory Y | P0 interoperability | Confirmation / controlled N test | Open; use Y |
| NCQ-003 | Optional-field table says “Yes” vs TOC TEST “No” | P0 validation | Netcash confirmation | Open; conservatively follow TOC TEST |
| NCQ-004 | p4 decimal grammar, range, rounding and locale | Financial integrity | Specification and boundary tests | Open |
| NCQ-005 | Allowed character set, whitespace, Unicode and trimming | Interoperability | Specification and encoding tests | Open |
| NCQ-006 | Callback authenticity/signature/source verification | Critical security | Written guidance and controlled verification | Open; implementation blocker |
| NCQ-007 | Callback acknowledgement and retry count/interval | Critical reliability | Written guidance and controlled failure test | Open |
| NCQ-008 | Duplicate delivery, replay window and event ordering | Financial safety | Written guidance and replay test | Open |
| NCQ-009 | TransactionAccepted lexical values and semantics | Lifecycle | Full schema and test evidence | Open |
| NCQ-010 | Reason optionality on Notify | Parser compatibility | Confirmation; Notify Response vs Notify table | Open |
| NCQ-011 | Method codes differ between eCommerce and Notify Response | Public API stability | Canonical current list from Netcash | Open; preserve raw |
| NCQ-012 | QR Amount precision/range/format | Financial integrity | QR specification and boundary tests | Open |
| NCQ-013 | QR P2 length and allowed characters | Correlation | QR specification and boundary tests | Open |
| NCQ-014 | QR URL encoding, parameter order and case sensitivity | Interoperability | Controlled reserved/Unicode tests | Open |
| NCQ-015 | QR Notify configuration: Token setup vs Pay Now Notify URL | Delivery | Netcash clarification and test | Open |
| NCQ-016 | QR callback omits RequestTrace/Method in QR table | Parser compatibility | Confirmation / live sample | Open |
| NCQ-017 | QR callback authenticity, replay and retry | Critical security | Written guidance and controlled test | Open |
| NCQ-018 | QR wallets, Bank EFT and SCode retail listed live-only in Test Mode | Testability/cost | Owner-approved isolated live test plan | Documented constraint |
| NCQ-019 | Default R100 new-service limit may hide card option | Onboarding | Merchant account configuration confirmation | Documented constraint |
| NCQ-020 | RequestTrace lookup auth, schema, errors, limits and reliability | Reconciliation | Separate contract and controlled test | Candidate/open |
| NCQ-021 | Credential validation cadence and NIWS_Partner details | Configuration lifecycle | Separate NIWS contract and scope approval | Candidate/open |
| NCQ-022 | Applicability of unpaid-code catalogue to Pay Now checkout declines | Status semantics | Netcash confirmation; current page is general/debit-order focused | Excluded from checkout enum |
| NCQ-023 | Refund rail coverage differs between detailed refund pages and April 2026 newsletter | Refund scope and financial safety | Current method-specific specification and controlled tests for each rail | Open; refunds deferred |
| NCQ-024 | Subscription Test Mode: eCommerce page says live-only while April 2026 newsletter says fully testable | Testability and lifecycle assurance | Netcash clarification and controlled sandbox evidence | Open; subscriptions deferred |
| NCQ-025 | NIWS SOAP request/response contracts, WSDL versioning and endpoint-specific auth not yet captured | Protocol interoperability | WSDLs, authoritative examples and endpoint-specific contract tests | Deferred outside P0 |
| NCQ-026 | Tokenisation GUI/Vault full request, response and token lifecycle contract not captured | PCI/security boundary | Complete official specification and security assessment | Deferred outside P0 |
| NCQ-027 | Statement transaction type, fee, reversal, sign and settlement mapping not modelled | Reconciliation correctness | Full statement examples, transaction code list and accounting guidance | Candidate for separate design |
| NCQ-028 | CreateInvoice XML schema/version, batch invoice lifecycle and IgnoreAmount resubmission semantics need implementation-level fixtures | Payment request interoperability | XSD version pin, controlled sandbox and duplicate/resubmission tests | Deferred |

## Implementation blockers

1. Do not claim callback authenticity until NCQ-006/017 are resolved.
2. Do not publish a closed payment-method enum until NCQ-011 is resolved.
3. Do not promise exact QR amount/reference validation until NCQ-012–014 are resolved.
4. Synthetic fixtures are not sandbox evidence.
5. Do not expose tokenisation, subscriptions or RequestTrace lookup in P0 without separate design and approval.

M002 can be reviewed with these uncertainties explicitly carried forward. They must not be silently closed during implementation.
