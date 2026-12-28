---
description: Database design, migrations, integrity and backup safety.
---

- Inspect the current schema and migration history before changing data structures.
- Use constraints, indexes and transactions deliberately.
- Never run destructive or production migrations without explicit approval and a backup/rollback plan.
- Do not put real secrets or personal data in seed files or fixtures.
- Document backup frequency, retention, restore testing and data ownership for production databases.
