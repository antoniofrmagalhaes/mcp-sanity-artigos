# Implementation Plan - Documentation Continuity Recommendations

Date: 2026-04-14  
Source assessment: [`docs/reports/documentation-structure-continuity-assessment-2026-04-14.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/reports/documentation-structure-continuity-assessment-2026-04-14.md)

## Objective
Detail how to implement the 5 recommendations from the documentation continuity assessment in a way that improves navigation, trust, reuse, and long-term consistency.

## Scope
In scope:
- create a central documentation entrypoint
- repair broken references in skill docs
- preserve the existing documentation split
- standardize report structure
- reduce drift between paired documentation files

Out of scope:
- changing application code
- redesigning the documentation taxonomy from scratch
- rewriting every doc in the repository

## Context
The previous assessment concluded that the repository already has a strong operational documentation framework, but it also identified two friction points:
- broken links to non-existent GitHub quality guidelines
- lack of a top-level `docs/README.md`

This implementation plan turns those findings into concrete work items with validation criteria.

## Implementation Summary

<table>
  <thead>
    <tr>
      <th>#</th>
      <th>Recommendation</th>
      <th>Implementation Goal</th>
      <th>Primary Outcome</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>1</td>
      <td>Add `docs/README.md`</td>
      <td>Create a navigation hub for the documentation system</td>
      <td>Faster discovery of entrypoints and reading order</td>
    </tr>
    <tr>
      <td>2</td>
      <td>Fix broken GitHub quality guideline references</td>
      <td>Restore trust in linked guidance</td>
      <td>No dead links in GitHub assistant docs</td>
    </tr>
    <tr>
      <td>3</td>
      <td>Preserve the current split of docs areas</td>
      <td>Formalize the current structure instead of replacing it</td>
      <td>Stable taxonomy with lower cognitive load</td>
    </tr>
    <tr>
      <td>4</td>
      <td>Standardize future reports</td>
      <td>Make reports comparable and repeatable</td>
      <td>More consistent audit and planning artifacts</td>
    </tr>
    <tr>
      <td>5</td>
      <td>Resolve `README`/`SKILL` drift</td>
      <td>Assign one canonical role to each paired file</td>
      <td>Less duplication and lower maintenance cost</td>
    </tr>
  </tbody>
</table>

## Execution Strategy
Implement the recommendations in this order:
1. Add the central index first, because it helps people and agents navigate every other document.
2. Fix broken references next, because stale links damage confidence immediately.
3. Lock in the documentation taxonomy so future additions stay aligned with the current model.
4. Define the report template so new artifacts remain comparable.
5. Rationalize paired files last, because that work depends on the canonical roles established above.

## Detailed Implementation

### 1. Add `docs/README.md`
Goal: make the documentation system discoverable without needing prior repo knowledge.

Implementation steps:
- Create `docs/README.md` at the repository root of the documentation tree.
- Describe the purpose of each major area:
  - `docs/guidelines`
  - `docs/runbooks`
  - `docs/skills`
  - `docs/plans`
  - `docs/reports`
- Define the reading order for typical work:
  - start with `AGENTS.md`
  - then read the relevant guideline or skill
  - then consult the matching runbook or report
- Include a short “when to use what” section.
- Add links to the most important starter documents:
  - style guideline
  - domain organization guideline
  - planner skill
  - report-generator skill
  - bugfix runbook

Validation criteria:
- `docs/README.md` exists and is concise.
- A new contributor can identify the correct entrypoint in under a minute.
- The file links to the main documentation areas without dead references.

Risks and mitigations:
- Risk: the index becomes too verbose and loses usability.
  - Mitigation: keep it short, purpose-driven, and link-first.
- Risk: the index becomes stale as docs evolve.
  - Mitigation: make the index the required update point whenever a new top-level docs area is created.

### 2. Fix broken GitHub quality guideline references
Goal: remove dead links from `github-assistant` and `github-issue-assistant` docs.

Implementation steps:
- Inspect the intended canonical quality guideline for GitHub PR and issue flows.
- Choose one of two paths:
  - create the missing guideline docs at the referenced paths, or
  - update the skills to point at the real canonical docs if the intended files already live elsewhere
- Update both `README.md` and `SKILL.md` in:
  - `docs/skills/github-assistant/`
  - `docs/skills/github-issue-assistant/`
- Verify both the narrative text and the hard gates point to the same canonical source.

Validation criteria:
- No stale reference remains to `docs/guidelines/github-pr-quality.md`.
- No stale reference remains to `docs/guidelines/github-issue-companion-quality.md`.
- The two GitHub skill documents point to an existing source of truth.

Risks and mitigations:
- Risk: multiple near-duplicate quality docs appear after the repair.
  - Mitigation: pick one canonical guideline per workflow and deprecate the rest explicitly.
- Risk: a link fix masks an unresolved process gap.
  - Mitigation: if no canonical doc exists, create it rather than only changing paths.

### 3. Preserve the current split between documentation areas
Goal: formalize the existing structure so future documentation work stays consistent.

Implementation steps:
- Treat the current split as the supported taxonomy:
  - `guidelines` for reusable rules
  - `runbooks` for stepwise operations
  - `skills` for agent workflows
  - `plans` for future implementation sequencing
  - `reports` for completed assessments and analyses
- Document that taxonomy in `docs/README.md`.
- Avoid introducing parallel top-level documentation categories unless a real new class of artifact appears.
- Use the existing structure as the default target for new content.

Validation criteria:
- New documentation can be classified into one of the five existing areas.
- No new top-level docs folder is introduced without a clearly different purpose.
- The taxonomy is documented in one place and reused elsewhere.

Risks and mitigations:
- Risk: a future author invents a new folder for a problem already covered.
  - Mitigation: require a taxonomy check before creating new docs roots.
- Risk: the taxonomy is implicit rather than explicit.
  - Mitigation: make the taxonomy visible in the new docs index.

### 4. Standardize future reports
Goal: make reports reusable, comparable, and easy to review.

Implementation steps:
- Define a standard report skeleton, at minimum:
  - objective
  - scope
  - evidence
  - findings
  - risks and mitigations
  - recommendations
  - traceability notes
- Keep HTML tables available for dense findings or comparisons.
- Add naming guidance for new reports, including:
  - date suffix
  - topic or subject
  - report purpose
- Use the current assessment report and this implementation plan as the baseline examples.

Validation criteria:
- New reports follow a recognizable structure.
- Findings remain traceable to concrete evidence.
- Reviewers can compare reports without re-learning the format each time.

Risks and mitigations:
- Risk: a rigid template makes reports feel forced.
  - Mitigation: keep the skeleton mandatory but allow flexible body sections.
- Risk: report quality drifts if the template is not used.
  - Mitigation: make the skeleton part of the report-generator skill guidance.

### 5. Reduce drift between `README.md` and `SKILL.md`
Goal: avoid duplicate maintenance burden and conflicting guidance.

Implementation steps:
- For each skill directory, decide the canonical role of `README.md` and `SKILL.md`.
- Recommended split:
  - `SKILL.md`: operational rules, gates, mandatory flow, stop rules, output contract
  - `README.md`: human-friendly overview, examples, and use cases
- Remove redundant content where both files say the same thing.
- Cross-link the files so readers can move from overview to rules and back again.
- Apply this pattern consistently to:
  - `docs/skills/planner/`
  - `docs/skills/report-generator/`
  - `docs/skills/github-assistant/`
  - `docs/skills/github-issue-assistant/`

Validation criteria:
- Each skill has a clearly defined file purpose.
- Changes to operational rules happen in one canonical place.
- Overview files no longer duplicate hard constraints.

Risks and mitigations:
- Risk: over-normalizing the files removes useful context.
  - Mitigation: preserve examples and quick orientation in `README.md`.
- Risk: the split is not applied consistently across skills.
  - Mitigation: document the canonical split in `docs/README.md`.

## Recommended Delivery Order
1. Create `docs/README.md`.
2. Repair the GitHub quality guideline references.
3. Add or update the canonical GitHub quality guideline documents if needed.
4. Normalize the report structure guidance.
5. Refactor the skill `README`/`SKILL` split to match the canonical pattern.

## Acceptance Criteria
The implementation is complete when:
- the docs tree has a clear entrypoint
- GitHub skill references no longer point to missing files
- the current documentation taxonomy is documented and preserved
- report outputs follow a repeatable structure
- the meaning of `README.md` and `SKILL.md` is explicit and consistent

## Traceability
- Source assessment: [`docs/reports/documentation-structure-continuity-assessment-2026-04-14.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/reports/documentation-structure-continuity-assessment-2026-04-14.md)
- Root governance: [`AGENTS.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/AGENTS.md)
- Supporting docs:
  - [`docs/guidelines/style-guideline/GUIDELINE.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/style-guideline/GUIDELINE.md)
  - [`docs/guidelines/domain-organization/GUIDELINE.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/domain-organization/GUIDELINE.md)
  - [`docs/runbooks/bugfix-development-fast-track/RUNBOOK.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/runbooks/bugfix-development-fast-track/RUNBOOK.md)
  - [`docs/skills/planner/SKILL.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/skills/planner/SKILL.md)
  - [`docs/skills/report-generator/SKILL.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/skills/report-generator/SKILL.md)

## Final Note
This is an implementation-oriented report, not a code change plan. It is intended to guide the next documentation pass with minimal ambiguity and high traceability.
