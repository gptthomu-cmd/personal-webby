---
description: Release, hosting, CI and rollback controls.
---

- Separate local, preview/staging and production environments.
- Never copy production secrets into local files or CI logs.
- Verify build, tests, environment variables, migrations, access controls and health checks before release.
- Require explicit approval before deploy, promote, rollback, DNS, billing or infrastructure changes.
- Document release owner, version, migration impact, smoke tests and rollback path.
