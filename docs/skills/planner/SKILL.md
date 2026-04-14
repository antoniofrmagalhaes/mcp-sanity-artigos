---
name: planner
description: Build execution plans in standalone mode from approved context (spec, report, request). Use for implementation planning, bug-fix planning, refactor planning, and phased delivery planning with scope, risks, validation criteria, and traceability.
---

# Skill: planner

## Objective
Produce an execution-ready plan with clear scope, ordered steps, risks, mitigations, and validation criteria.

## File Roles
- `SKILL.md` is the operational contract and source of truth for planning output.
- `README.md` is the orientation layer with a compact overview and example structure.

## Scope
Use for planning:
- implementation
- bug fix
- refactor
- phased delivery

## Mandatory Inputs
Minimum planning context:
- objective/problem statement
- expected outcome
- constraints (when available)

Optional but recommended:
- approved report(s)
- technical references

## Gates (hard stop)
1. Goal is explicit and testable.
2. Scope boundaries are explicit (`in` / `out`).
3. Plan steps are ordered and actionable.
4. Risks and mitigations are documented.
5. Validation criteria exist per relevant phase.

## Mandatory Flow
1. Normalize goal, scope, and constraints.
2. Define technical strategy and execution sequence.
3. Add acceptance/validation criteria per phase.
4. Add risks, mitigations, and assumptions.
5. Return plan with explicit traceability to source context.

## Stop Rules
- Stop if objective is ambiguous after normalization.
- Stop if scope cannot be bounded.
- Stop if no validation criteria can be defined.

## Mandatory Output Evidence
Return:
- plan objective
- scope (`in` / `out`)
- ordered implementation steps
- risks and mitigations
- validation criteria
- traceability references

## Definition of Done
- Plan is executable without hidden assumptions.
- Steps, risks, and validations are explicit.
- Traceability to source context is present.
