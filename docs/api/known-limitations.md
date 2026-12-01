# Known API Limitations and Open Questions

Unknown means insufficient evidence, not necessarily unsupported.

| ID | Question | Impact | Evidence required | Status |
|---|---|---|---|---|
| NCQ-001 | Complete eCommerce POST fields, constraints, ordering and encoding | P0 | Current full guide and quick-start | Open |
| NCQ-002 | Test-mode behaviour and simulatable methods | P0 | Official test guide and authorised test | Open |
| NCQ-003 | Notify authenticity/signature mechanism | Critical | Full spec / Netcash confirmation | Open |
| NCQ-004 | Duplicate/reference enforcement and replay | Financial safety | Contract and controlled test | Open |
| NCQ-005 | Exact TransactionAccepted meaning and full notify fields | Lifecycle | Full notify contract | Open |
| NCQ-006 | QR amount formatting, encoding and field constraints | P0 | QR spec and test vectors | Open |
| NCQ-007 | QR notification authenticity and replay | Critical | Official specification | Open |
| NCQ-008 | Browser return semantics for delayed methods | Lifecycle | Official guide and controlled test | Open |
| NCQ-009 | Refund/tokenisation/subscription operation contracts | Candidate | WSDL and operation docs | Open |
| NCQ-010 | Form fields only or optional HTML helper in SDK | API design | ADR after discovery | Open |

Do not close questions using assumptions or third-party library behaviour.
