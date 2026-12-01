# Domain Ontology

Definitions are conceptual; wire fields and statuses must be grounded in Netcash contracts.

| Concept | Definition | Distinction |
|---|---|---|
| Merchant | Netcash account receiving proceeds | Not SDK consumer |
| Service credential | Secret key for a Netcash service | Pay Now, Vault and other keys differ |
| Merchant token | Token identifying QR merchant/paypoint context | Not Pay Now service key |
| Software Vendor Key | Netcash software-origin identifier | Not merchant credential |
| Payment intention | Application's commercial intent to collect amount | Exists before provider instruction |
| Payment instruction | Concrete request/form submission | Does not prove payment |
| Payment attempt | One attempt to satisfy intention | Multiple attempts possible |
| Provider transaction | Transaction recognised by Netcash | Only model exposed identifiers/statuses |
| Payment method | Rail/instrument such as card or Instant EFT | QR is initiation channel, not necessarily funding rail |
| Return URL | Browser navigation after hosted flow | Not authoritative proof |
| Notify/postback | Asynchronous server notification | Untrusted until validated |
| Refund instruction | Request to return funds | Separate from refund outcome |
| Settlement evidence | Provider evidence of settlement | Not authorisation or acceptance |

Do not impose a universal status enum prematurely. Capture exact wire values, map only with evidence, and preserve unknown values. Any ontology change requires definitions, examples, source evidence, impact analysis and ADR if material.
