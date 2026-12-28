---
description: Testing strategy and quality gates.
---

- Test expected behavior, boundary cases, failure paths and regressions.
- Prefer deterministic tests with isolated fixtures.
- Use unit tests for pure logic, integration tests for boundaries and end-to-end tests for critical user journeys.
- Do not weaken or delete tests simply to obtain a green build.
- Record flaky, skipped and environment-blocked tests honestly.
