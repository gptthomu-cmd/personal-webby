---
name: test-and-verify
description: Run a focused verification pass and report actual evidence.
---

# Test And Verify

1. Read package scripts and CI configuration; do not guess commands.
2. Select relevant lint, typecheck, unit, integration, e2e and build checks.
3. Run targeted tests first, then broader checks if feasible.
4. Preserve failing output; do not alter tests merely to get green.
5. Inspect browser/runtime logs where relevant.
6. Review Git diff and generated artifacts.
7. Report passed, failed, skipped and blocked checks separately.
