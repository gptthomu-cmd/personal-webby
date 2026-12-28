---
name: ai-agent-risk-review
description: Review an AI agent or automation for safe bounded execution.
---

# Ai Agent Risk Review

1. Identify purpose, owner, inputs, outputs and tools.
2. Map data access and trust boundaries.
3. Define least-privilege permissions and denied actions.
4. Test prompt injection and untrusted tool-output handling.
5. Require approval for consequential external actions.
6. Add timeouts, retries, idempotency, audit logs and kill switch.
7. Test partial failure, duplicate events and recovery.
8. Report residual risk; do not enable autonomous external actions by default.
