# Report - About Page Section Replacement Options

Date: 2026-04-14
Target page: [`app/components/about-page-content.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/about-page-content.tsx)
Section to replace: current "Frentes de atuação" block on the about page

## Objective
Define replacement options for the current 4-card section on the about page and prepare a direction choice before implementation.

Requested replacement:
- remove the current topic entirely
- create a new section with moving images
- use the title `Atuação para além do processo`
- use the supporting text `Presença e contribuição no cenário jurídico, acadêmico e institucional`

## Scope
In scope:
- section-level design planning
- motion direction planning
- layout options
- implementation considerations and risks

Out of scope:
- implementation
- image selection or final crop decisions
- commit creation

## Method / Evidence
Evidence considered:
- current about page structure in [`app/components/about-page-content.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/about-page-content.tsx)
- site design rules in [`docs/guidelines/style-guideline/GUIDELINE.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/style-guideline/GUIDELINE.md)

Relevant design constraints from the guideline:
- tone must stay formal, calm, editorial, premium-leaning
- motion should stay low-intensity and service-oriented
- section titles should carry most of the weight
- surfaces should use restrained borders and soft contrast
- avoid dramatic interaction systems

## Current Section Assessment
The current section works structurally, but it is no longer aligned with the new content goal.

Current behavior:
- centered editorial intro
- 4 static cards
- repeated informational framing

Why it should be replaced:
- the new brief asks for external presence and contribution, not service categorization
- cards communicate taxonomy; images communicate presence, recognition, and institutional footprint
- the about page already has other text-heavy sections, so a more visual block is a better counterweight here

## New Section Content Anchor
This should be the fixed content shell across all versions:

- Title: `Atuação para além do processo`
- Support text: `Presença e contribuição no cenário jurídico, acadêmico e institucional`

Interpretation:
- this is a credibility and presence section
- it should feel editorial rather than promotional
- the images should imply trajetória, autoridade, docência, mídia, eventos, and atuação institucional

## Version Options

### V1. Editorial Horizontal Filmstrip
Concept:
- a centered intro followed by a wide horizontal moving strip of editorial photos

Layout:
- centered title and support text
- one horizontal image rail below
- 5 to 8 images visible across the animation cycle
- images in mixed widths, but fixed height

Motion:
- slow continuous left-to-right or right-to-left drift
- no abrupt snap, no carousel controls by default

Strengths:
- easiest to understand
- strongest editorial feel
- visually lighter than cards
- low implementation risk

Risks:
- can look generic if all image sizes are identical
- needs careful cropping so faces and contexts are not cut poorly

Best use when:
- the user wants something elegant, quiet, and obviously premium

### V2. Two-Layer Parallax Gallery
Concept:
- two horizontal image tracks moving at slightly different speeds

Layout:
- centered intro
- top strip with larger images
- bottom strip with slightly smaller images
- staggered start positions to avoid grid stiffness

Motion:
- continuous drift with different speeds per row
- subtle parallax feel, still restrained

Strengths:
- richer movement than a single strip
- creates visual depth without becoming flashy
- works well with mixed content: mídia, aula, evento, retratos institucionais

Risks:
- more complex to tune
- can become busy if too many images are shown at once

Best use when:
- the section needs more visual energy while staying within the brand tone

### V3. Split Hero With Moving Sidebar Gallery
Concept:
- left side carries the editorial text, right side carries a vertical moving gallery

Layout:
- split section
- left column: title, supporting copy, maybe a short credibility line
- right column: stacked image viewport with slow vertical motion

Motion:
- vertical loop of images
- subtle mask fade at top and bottom

Strengths:
- strong hierarchy
- keeps the message legible and grounded
- fits the about page, which already uses split composition elsewhere

Risks:
- less immersive than a full-width gallery
- can feel too static if the motion is minimal and the image stack is narrow

Best use when:
- the goal is to keep the section highly readable and structurally conservative

### V4. Mosaic Wall With Gentle Float
Concept:
- asymmetrical mosaic of framed images with micro-motion

Layout:
- centered intro
- below it, a masonry-like composition of 5 to 7 images
- images vary in size and proportion
- one dominant image, others secondary

Motion:
- small vertical float offsets and slow fade-ins
- no continuous scrolling rail

Strengths:
- most bespoke-looking option
- strongest art direction potential
- avoids the "carousel template" look

Risks:
- highest layout complexity
- easiest version to get wrong on mobile
- requires better image selection quality

Best use when:
- the client wants the section to feel custom and signature-driven

### V5. Institutional Timeline Gallery
Concept:
- a visual timeline of presence across contexts

Layout:
- title and support text at top
- below, a horizontal sequence of image panels connected by a fine line
- each image can optionally carry a short context label such as `Mídia`, `Docência`, `IBDFAM`, `Publicação`

Motion:
- slow horizontal auto-scroll
- hover pauses motion on desktop

Strengths:
- clearest semantic storytelling
- helps explain why the section exists
- links visual content to authority signals

Risks:
- labels can make the section feel more explanatory than editorial
- too much metadata would reduce sophistication

Best use when:
- the user wants a stronger narrative layer and more explicit institutional framing

## Comparative Assessment

<table>
  <thead>
    <tr>
      <th>Version</th>
      <th>Visual Character</th>
      <th>Complexity</th>
      <th>Brand Fit</th>
      <th>Mobile Risk</th>
      <th>Implementation Risk</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>V1</td>
      <td>Editorial, calm, clear</td>
      <td>Low</td>
      <td>High</td>
      <td>Low</td>
      <td>Low</td>
    </tr>
    <tr>
      <td>V2</td>
      <td>Editorial with depth</td>
      <td>Medium</td>
      <td>High</td>
      <td>Medium</td>
      <td>Medium</td>
    </tr>
    <tr>
      <td>V3</td>
      <td>Structured, conservative</td>
      <td>Low to medium</td>
      <td>High</td>
      <td>Low</td>
      <td>Low</td>
    </tr>
    <tr>
      <td>V4</td>
      <td>Most custom and art directed</td>
      <td>High</td>
      <td>Medium to high</td>
      <td>High</td>
      <td>High</td>
    </tr>
    <tr>
      <td>V5</td>
      <td>Narrative and institutional</td>
      <td>Medium</td>
      <td>High</td>
      <td>Medium</td>
      <td>Medium</td>
    </tr>
  </tbody>
</table>

## Recommendation
Primary recommendation: `V2. Two-Layer Parallax Gallery`

Why:
- it replaces the removed card grid with clearly visual content instead of another static grid
- it preserves the calm editorial tone better than a heavy mosaic treatment
- it creates motion without looking promotional
- it gives enough visual richness to justify the new section title and subject

Conservative fallback: `V1. Editorial Horizontal Filmstrip`

Why:
- simplest to implement cleanly
- lowest mobile and cropping risk
- still materially better aligned with the brief than the current card block

## Suggested Structural Direction For Implementation
Independent of the chosen version, the section should likely follow this structure:

1. warm neutral background or very light editorial surface
2. centered intro with:
   - small kicker optional, but not required
   - title `Atuação para além do processo`
   - supporting line `Presença e contribuição no cenário jurídico, acadêmico e institucional`
3. visual gallery below with restrained motion
4. optional micro-context labels only if the chosen image set lacks clarity

## Motion Rules
To stay inside the current design language:
- animation should be slow and continuous
- avoid autoplay snap carousels
- avoid bouncy easing
- avoid scaling images on hover as the primary effect
- prefer drift, stagger, fade masks, and subtle parallax
- mobile should simplify motion if needed instead of trying to preserve the full desktop behavior

## Image Requirements
Before implementation, the image set should be reviewed for:
- consistent visual quality
- balanced crop opportunities
- diversity of context: mídia, aula, institucional, evento, publicação
- minimum count of at least 5 usable images for V1 or V3
- minimum count of at least 7 usable images for V2, V4, or V5

## Risks And Mitigations
- Risk: the section becomes visually noisy.
  - Mitigation: limit simultaneous image count, preserve whitespace, and keep typography dominant.
- Risk: motion feels generic or cheap.
  - Mitigation: avoid conventional carousel UI and use slow directional drift instead.
- Risk: mobile layout becomes cramped.
  - Mitigation: collapse to a simpler single-track or stacked treatment on smaller screens.
- Risk: the chosen image set does not support the concept.
  - Mitigation: choose the version only after reviewing the actual images.

## Decision Guidance
Choose `V1` if:
- the priority is speed, stability, and low risk

Choose `V2` if:
- the priority is a stronger visual replacement with refined motion

Choose `V3` if:
- the priority is hierarchy and conservative readability

Choose `V4` if:
- the priority is distinctiveness and bespoke art direction

Choose `V5` if:
- the priority is explicit institutional storytelling

## Next Step
After approval, the next implementation planning pass should decide:
- which version to build
- which images will be used
- whether the section includes labels or images only
- whether the motion should loop automatically or pause on interaction

## Traceability
- Target page: [`app/components/about-page-content.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/about-page-content.tsx)
- Visual rules: [`docs/guidelines/style-guideline/GUIDELINE.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/style-guideline/GUIDELINE.md)
- Root working rules: [`AGENTS.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/AGENTS.md)
