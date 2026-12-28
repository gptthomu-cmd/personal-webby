---
name: database-change
description: Plan and implement safe database changes.
---

# Database Change

1. Inspect schema, migration history, constraints, indexes and data volume assumptions.
2. Define backward-compatible migration and rollback strategy.
3. Identify lock, downtime, data-loss and privacy risks.
4. Create migration and tests; use synthetic data.
5. Validate on a disposable/local database.
6. Never apply to shared or production data without explicit approval and a verified backup.
7. Report migration order, checks and rollback steps.
