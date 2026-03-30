# Style Guideline

## 1. Visual Identity
The dominant visual language is formal, calm, and premium-leaning, with clear legal-service posture rather than promotional exuberance. The product repeatedly relies on three color behaviors: dark green for authority and structural emphasis, warm gold/sand for accent and guidance, and warm off-white or beige surfaces for most reading areas. Dark green is the dominant anchor across the header, footer, hero variations, article headers, service detail panels, and primary dark sections. Gold and sand tones are consistently secondary: they introduce sections, color small labels, support icons, draw thin dividers, and mark actions without taking over entire layouts. Neutral surfaces are rarely stark white only; most content-heavy areas lean slightly warm, which keeps the interface softer and more editorial than corporate-tech.

Typography is one of the clearest identity signals. Large serif headlines are the default device for major section titles, page titles, featured card titles, and editorial hierarchy. Sans-serif text carries body copy, metadata, labels, navigation, forms, and utility content. This serif-plus-sans split is dominant and should be treated as foundational. Visual weight is top-heavy by design: headlines carry strong presence, supporting text is quieter and lower contrast, and actions are visually controlled rather than oversized.

## 2. Visual Composition
The site consistently favors wide centered containers, strong side breathing room, and generous vertical spacing between sections. The overall composition is spacious rather than dense. Reading rhythm is usually established by one focal block at the top of a section, followed by either a grid of cards, a split layout, or a single emphasized panel.

Two composition modes recur throughout the product. The first is centered editorial framing: centered heading, centered support copy, and then a carousel, CTA, or compact group beneath it. The second is an offset split layout: explanatory text on one side and a visual, form, or high-contrast detail panel on the other. Both patterns are stable and repeated across major surfaces. The site uses asymmetry selectively to create emphasis, but the page still feels balanced and controlled rather than dynamic or experimental.

Whitespace is a major part of the visual system. Cards have comfortable internal padding, sections breathe vertically, and content groups are separated clearly rather than stacked tightly. Visual hierarchy is usually established by scale, spacing, contrast shifts, and surface changes instead of decorative complexity.

## 3. Section Anatomy
Sections repeatedly open with a small uppercase eyebrow or metadata line, then move into a large headline, then one supporting paragraph or short explanatory block. This pattern is dominant on the homepage, services page, article areas, testimonials, contact, and booking flows. When a section needs more trust signaling, the supporting copy is often placed inside a bordered or indented block instead of being left as plain paragraph text.

Repeated content is usually presented in one of four recurring shapes:
- bordered cards on light warm surfaces
- dark emphasis panels with light text
- stacked list rows with separators
- carousels that still preserve card-like framing

The default implementation for the light card family should be treated as a project-level utility, not reinvented per section. Use the warm card surface tokens and semantic classes defined in `app/globals.css` as the baseline for services, testimonials, article previews, and similar framed content.

Sections rarely feel open-ended. They usually conclude with a single next step, a compact action row, or a clear terminal content block such as a form, CTA, article link, or footer handoff. Decorative separators, accent lines, and subtle section dividers are recurrent rhythm devices and should be preserved where a transition needs visual punctuation.

## 4. Content Presentation Style
The content presentation is direct, explanatory, and institutional, with restrained persuasion. Headlines tend to make clear promises or frame a subject with confidence rather than using playful or abstract language. Supporting text is usually moderate in density: longer than tagline copy, shorter than long-form editorial prose, and written to help interpretation and trust-building.

Scannability is supported through uppercase metadata, grouped info items, short explanatory cards, and segmented detail panels. Emphasis is usually sparse. The interface does not rely on repeated bold highlights, loud badges, or multiple competing accent treatments. Instead, emphasis comes from one strong serif heading, one accent label, one clear CTA, and orderly content grouping.

Calls to action follow two recurring visual modes. Primary CTAs are warm gold filled buttons with dark text and light lift on hover. Secondary CTAs are quieter bordered or text-based links, often uppercase, frequently paired with small arrow icons, and used at the edge of sections or cards rather than dominating the layout. This hierarchy is stable across homepage, service flows, and article flows.

## 5. Imagery and Visual Assets
Imagery is present but not universal, and when it appears it is treated as supporting authority rather than spectacle. The most stable uses are:
- a formal portrait image in a framed editorial block
- article cover images displayed large and clean
- a photographic background used behind a high-contrast CTA section

These assets are typically paired with strong text blocks and restrained overlays. The product does not use busy collage composition, decorative illustration systems, or dense iconography as a core identity device. Instead, supportive visual atmosphere comes more often from gradients, radial glows, subtle textures, thin accent strokes, geometric dividers, and calm shadowing.

Imagery is therefore a mixed but controlled pattern. Photography is part of the product language, but the broader system does not depend on image-heavy layouts to feel complete. New work should not force imagery where the existing product would normally rely on typography, spacing, and surface contrast.

## 6. Interaction Feel
The interaction personality is restrained, stable, and service-oriented. Motion is used mostly for feedback and gentle emphasis: small hover shifts, opacity changes, shadow changes, carousel movement, and light directional icon motion. The mobile drawer, floating WhatsApp entry point, card hovers, and CTA buttons all reinforce this pattern.

Nothing in the current product suggests an expressive or motion-led experience. Hover behavior is noticeable but brief. Transitions support clarity rather than delight-first branding. The site should continue to feel calm, formal, and reliable during interaction.

## 7. Consistency Rules
- Keep dark green as the primary authority surface for navigation, major headers, key emphasis bands, and important action zones.
- Keep warm gold and sand as supporting accents for labels, icons, borders, dividers, metadata, and action emphasis.
- Keep major headings in serif and operational text in sans-serif.
- Preserve the repeated header rhythm of eyebrow, headline, then support copy.
- Use spacious centered containers and avoid crowding content toward screen edges.
- Structure repeated content as cards, rows, or framed panels with visible separation.
- Maintain one dominant focal point per section instead of distributing equal weight everywhere.
- Use shadows and borders softly; surfaces are separated, not dramatized.
- Keep CTAs visually hierarchical: one primary action, then quieter secondary actions.
- Use motion as low-intensity feedback only.
- Treat the standard warm card surface as a reusable system. Prefer `.card-surface-warm` for static cards and `.card-surface-warm-interactive` for clickable cards instead of repeating custom beige, border, and shadow values inline.

## 7.1 Card Surface Recipe
The standard light card family used across services, testimonials, and article previews should inherit from shared semantic utilities in `app/globals.css`.

- `.card-surface-warm`: use for static cards or framed panels on warm neutral surfaces.
- `.card-surface-warm-interactive`: use for links and hoverable cards that follow the same visual shell.
- `.card-accent-frame`: use for compact accent containers such as icon or quote holders inside those cards.

Current baseline tokens:
- `--card-bg-warm: #e8dccb`
- `--card-border-soft: rgba(36, 68, 62, 0.08)`
- `--card-shadow-soft: 0 8px 24px rgba(15, 23, 42, 0.04)`
- `--card-hover-opacity: 0.95`

Rules for this family:
- Do not introduce new beige background values for standard cards unless the section is intentionally outside this family.
- Do not create one-off shadow recipes for standard cards when the shared surface classes already fit.
- Keep accents inside these cards in the gold/sand family, usually via `var(--color-elegance)` or related soft accent frames.
- Let the internal layout vary by context, but keep the outer surface consistent unless the design is intentionally a dark emphasis panel.

## 8. Do
- Start major sections with a concise uppercase cue when that section needs framing or categorization.
- Use serif headlines to carry emotional weight, authority, and visual identity.
- Place explanatory copy in clearly separated blocks instead of letting everything read as one continuous mass.
- Prefer warm neutral surfaces for cards, forms, article containers, and supporting panels.
- Use dark panels selectively to create contrast for service details, page intros, or conversion moments.
- Keep article, service, and testimonial content framed inside clear containers with restrained borders and spacing.
- Preserve the product’s balanced mix of editorial calm and professional clarity.
- Let spacing create hierarchy before adding more visual devices.

## 9. Don’t
- Don’t introduce bright branding colors, neon accents, or highly saturated decorative fills beyond the narrow functional exceptions already present.
- Don’t flatten the interface into generic white SaaS panels with cold grays and minimal contrast hierarchy.
- Don’t replace serif display typography with fully utilitarian heading styles.
- Don’t overload sections with multiple primary actions, loud badges, or simultaneous visual focal points.
- Don’t tighten spacing to the point that sections feel compressed or transactional.
- Don’t introduce playful illustration language, heavy glassmorphism, or expressive animation systems that the current product does not support.
- Don’t assume every section needs photography; many current sections rely on type, contrast, and card structure alone.
- Don’t treat one-off asymmetries or showcase arrangements as the default layout rule for all future work.

## 10. Confidence Notes
- Palette behavior, typography split, section spacing, card framing, and CTA hierarchy are dominant patterns with high confidence.
- Header alignment is mixed by context: centered headers are common in editorial and carousel-led sections, while left-aligned headers are common in split layouts and operational pages. Both are valid existing patterns.
- Image usage is recurring but not fully standardized. The product uses photography in important surfaces, but many sections remain image-light without feeling incomplete.
- Interaction language is consistently subtle, but the total motion vocabulary is still small; future work should stay conservative rather than trying to extrapolate richer animation rules that are not yet present.
