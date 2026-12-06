# Development Agent Protocol

## Branch discipline

All development occurs directly on the dedicated `development` branch. Never create feature/task/fix/sprint branches and never commit development changes to `main`. Verify the active target ref before every write. Pull requests, including automated dependency updates, should target `development`; release promotion to `main` is separate.

Use the assigned sprint as work contract. Inspect repository before editing. For API work, capture official source URL/access date, operation, protocol, field constraints and evidence class. Keep raw wire fixtures separate from SDK types. Test valid/invalid inputs, malformed/unexpected responses, error mapping, redaction and duplicate-submission hazards. Live tests are opt-in, isolated and explicitly authorised. Never run a test that can move real money without explicit approval and safeguards.

Before reporting completion, list the commits made on `development`, changed files, evidence, commands/results, skipped tests and remaining work. Do not claim verification that was not executed.
