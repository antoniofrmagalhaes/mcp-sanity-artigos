---
name: report-generator
description: Generate standalone technical reports from pilot requests (audit, quality, status, diagnosis, planning support). Use when the pilot asks for a robust report with structured sections, concrete evidence, risk/mitigation analysis, and HTML tables inside markdown when analysis requires tabular findings.
---

# Skill: report-generator

## Objective
Produce robust, traceable technical reports tailored to the pilot request.

## File Roles
- `SKILL.md` is the operational contract and source of truth for report generation.
- `README.md` is the orientation layer with examples and a recommended skeleton.

## Scope
Supported report intents:
- quality audit
- technical diagnosis
- execution/status report
- planning support report
- custom report format requested by pilot

## Mandatory Inputs
Minimum input contract:
- report objective
- target scope/artifact
- expected output format (if specified by pilot)

## Gates (hard stop)
1. Report objective and audience are explicit.
2. Scope and evidence sources are explicit.
3. Mandatory sections required by pilot are explicit.
4. Findings are backed by concrete evidence.
5. Risks and mitigations are documented.

## Mandatory Flow
1. Classify report intent and required structure.
2. Collect evidence and map findings.
3. Build report with required sections and traceability.
4. Use HTML table(s) inside markdown for findings/comparisons when tabular analysis is needed.
5. Add risks, mitigations, and actionable recommendations.
6. Return final report artifact aligned with pilot request.

## Stop Rules
- Stop if objective/scope is ambiguous.
- Stop if evidence is insufficient for requested claims.
- Stop if mandatory pilot sections cannot be satisfied.

## Mandatory Output Evidence
Report must include:
- objective and scope
- evidence references (files, lines, commands, outputs when applicable)
- findings (HTML table in markdown when suitable)
- risks and mitigations
- recommendations / next actions

## Standard Skeleton
Use this structure unless the pilot explicitly requests a different one:
1. Objective
2. Scope
3. Method / evidence sources
4. Findings
5. Risks and mitigations
6. Recommendations
7. Traceability references

## Definition of Done
- Report matches pilot intent and requested format.
- Claims are evidence-backed and traceable.
- Risks/mitigations and recommendations are explicit.
