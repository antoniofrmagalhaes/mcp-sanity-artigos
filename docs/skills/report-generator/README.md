# report-generator

Standalone report skill for robust technical documentation and audit-style outputs.

## Source Of Truth
- [`SKILL.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/skills/report-generator/SKILL.md)

## What this skill does
- Produces technical reports tailored to pilot requests.
- Supports audit, diagnosis, status, and planning-support reports.
- Enforces evidence-backed findings and explicit risk/mitigation sections.
- Uses HTML tables inside markdown for structured findings when needed.

## Standalone and future orchestration usage
- Works as a standalone skill when the pilot directly asks for a report.
- Designed to be reusable by higher-level orchestration flows (for example, future agent routing for audit requests).

## Typical use cases
- "Generate a quality audit report for feature X"
- "Create a technical diagnosis report for module Y"
- "Produce an execution status report with risks and mitigations"

## Recommended report skeleton
1. Objective
2. Scope
3. Method / evidence sources
4. Findings
5. Risks and mitigations
6. Recommendations
7. Traceability references

## File Roles
- `README.md` is the quick orientation layer and example index.
- `SKILL.md` is the execution contract and output specification.

## Findings table pattern (HTML in markdown)
Use HTML table for dense findings (severity, impact, evidence, recommendation), for example:

```html
<table>
  <thead>
    <tr>
      <th>Severity</th>
      <th>Finding</th>
      <th>Evidence</th>
      <th>Recommendation</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>High</td>
      <td>Missing validation in API boundary</td>
      <td>src/api/handler.ts:42</td>
      <td>Add input schema validation and tests</td>
    </tr>
  </tbody>
</table>
```

## Quality expectations
- No unsupported claims.
- Every critical finding has evidence.
- Every major risk has mitigation.
- Language is objective and actionable.
