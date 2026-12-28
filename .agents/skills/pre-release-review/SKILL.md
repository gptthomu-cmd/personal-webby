---
name: pre-release-review
description: Prepare a release readiness report without deploying.
---

# Pre Release Review

1. Confirm release scope, target environment and approved commit.
2. Verify build, tests, typecheck, lint and dependency/security checks.
3. Review secrets and environment variable names without exposing values.
4. Review migrations, backups, access controls and data handling.
5. Verify health checks, monitoring, rollback and smoke-test plan.
6. Identify unresolved defects and release risks.
7. Produce GO / NO-GO recommendation with evidence.
8. Never deploy or promote without explicit approval.
