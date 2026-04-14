# planner

Standalone planning skill for implementation, bug-fix, and refactor workflows.

## Source Of Truth
- [`SKILL.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/skills/planner/SKILL.md)

## What this skill does
- Converts request context into an execution-ready plan.
- Structures scope, sequence, risks, mitigations, and validations.
- Produces traceable planning artifacts for implementation handoff.

## Typical use cases
- "Plan implementation of feature X"
- "Plan refactor of module Y with low regression risk"
- "Plan a bug-fix rollout with validation checkpoints"

## Plan structure (recommended)
1. Objective and context
2. Scope in / scope out
3. Technical strategy
4. Ordered implementation sequence
5. Validation criteria (by phase)
6. Risks and mitigations
7. Traceability

## File Roles
- `README.md` gives the quick orientation and recommended structure.
- `SKILL.md` defines the execution contract, gates, and output expectations.

## Quality expectations
- Objective and scope must be unambiguous.
- Steps must be actionable and sequenced.
- Risk section must include mitigation for each major risk.
- Validation criteria must be measurable.
