---
description: Backend APIs, validation, authorization and reliability.
---

- Validate and normalize all untrusted inputs at boundaries.
- Enforce authentication and authorization on the server, not only in the UI.
- Use explicit error handling and stable API contracts.
- Apply rate limits and abuse controls to sensitive endpoints.
- Avoid leaking stack traces, secrets or internal identifiers to clients.
- Use idempotency for retryable operations with side effects where appropriate.
