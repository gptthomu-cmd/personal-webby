---
description: Repository architecture and change management.
---

- Map the current architecture before changing it.
- Keep modules cohesive and boundaries explicit.
- Avoid introducing services, queues, caches or abstractions without a documented need.
- Record material architectural decisions in `docs/decisions/` using context, options, decision and consequences.
- Preserve backward compatibility unless a breaking change is approved and documented.
