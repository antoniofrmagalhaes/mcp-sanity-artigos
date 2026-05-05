# Style Guideline

## 1. Visual Direction

- Tone: formal, calm, editorial, premium-leaning.
- Primary contrast: warm noir authority surfaces over soft parchment text and panels.
- Accent behavior: muted gold supports hierarchy, marks actions, and creates editorial warmth.
- Green behavior: institutional green remains available as a secondary authority color, not the dominant surface color.
- Default emphasis: typography, spacing, surface contrast, and restrained borders.

## 2. Palette

| Role                   | Preview                                                                                                     | Token                     | Value          | Use                                                                                                                                          |
| ---------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Noir authority         | <span style="display:inline-block;width:18px;height:18px;border:1px solid #ccc;background:#0c0a08;"></span> | `--color-noir`            | `#0c0a08`      | Hero, header overlay, footer, dark panels, emphasis bands                                                                                    |
| Noir translucent       | <span style="display:inline-block;width:18px;height:18px;border:1px solid #ccc;background:#2b2520;"></span> | `--color-noir-overlay`    | `rgb(12 10 8)` | Overlays and sticky header backgrounds with alpha                                                                                            |
| Parchment text         | <span style="display:inline-block;width:18px;height:18px;border:1px solid #ccc;background:#f5f0e8;"></span> | `--color-parchment`       | `#f5f0e8`      | Primary text on dark surfaces                                                                                                                |
| Muted gold             | <span style="display:inline-block;width:18px;height:18px;border:1px solid #ccc;background:#c9a96e;"></span> | `--color-muted-gold`      | `#c9a96e`      | Kicker lines, metadata, dividers, icons, quiet emphasis                                                                                      |
| Gold highlight         | <span style="display:inline-block;width:18px;height:18px;border:1px solid #ccc;background:#e8d4a8;"></span> | `--color-gold-highlight`  | `#e8d4a8`      | Hero emphasis, selected text accents, premium highlights                                                                                     |
| Kicker contrast        | <span style="display:inline-block;width:18px;height:18px;border:1px solid #ccc;background:#6f512f;"></span> | `--color-kicker-contrast` | `#6f512f`      | Inline/centered kickers on light surfaces, light-surface dividers, carousel bullets, card icons, secondary links, and profile external links |
| Institutional green    | <span style="display:inline-block;width:18px;height:18px;border:1px solid #ccc;background:#24443e;"></span> | `--color-trust`           | `#24443e`      | Secondary authority color, form submit states, legacy cues                                                                                   |
| Soft parchment surface | <span style="display:inline-block;width:18px;height:18px;border:1px solid #ccc;background:#f5f0e8;"></span> | `--color-background`      | `#f5f0e8`      | Main light page background                                                                                                                   |
| Aged document surface  | <span style="display:inline-block;width:18px;height:18px;border:1px solid #ccc;background:#ede2d2;"></span> | `--color-document`        | `#ede2d2`      | Article sheets and editorial light panels                                                                                                    |
| Warm standard card     | <span style="display:inline-block;width:18px;height:18px;border:1px solid #ccc;background:#dac7ab;"></span> | `--card-bg-warm`          | `#dac7ab`      | Standard light cards and framed panels                                                                                                       |

Notes:

- Yes, Markdown can represent palette previews. In this file, HTML `span` swatches are used because they render well in GitHub-style Markdown.
- If a renderer strips HTML, keep the `Token` and `Value` columns as the fallback source of truth.
- The working direction is `Home Hero Editorial`: warm dark surfaces, parchment text, muted gold accents, and restrained use of green.
- When alpha is needed for overlays, derive it from `rgb(12 10 8)` in the `0.52` to `0.95` range.

## 3. Typography

- Serif is the default for major headings, featured titles, and editorial emphasis.
- Sans-serif is the default for body text, metadata, labels, navigation, forms, and utility content.
- Canonical serif family: `Cormorant Garamond`.
- Canonical sans-serif family: `Outfit`.
- Major sections usually follow: eyebrow, headline, supporting copy.
- Headings should carry most of the visual weight. Supporting text should stay quieter.
- Section titles usually use serif.
- Functional or informational card titles usually use sans.

### 3.0 Type Roles

| Role             | Typical size     | Line height      | Tracking               | Family       | Use                                                   |
| ---------------- | ---------------- | ---------------- | ---------------------- | ------------ | ----------------------------------------------------- |
| `section-title`  | `52px` to `58px` | `0.9` to `0.96`  | `-0.04em` to `-0.05em` | serif        | Major section titles and page intros                  |
| `section-body`   | `18px` to `19px` | `1.6` to `1.75`  | neutral                | sans         | Section descriptions and editorial support copy       |
| `paragraph-body` | `15px` to `17px` | `1.45` to `1.8`  | neutral                | sans         | Long paragraphs, support copy, and explanatory blocks |
| `card-title`     | `23px` to `35px` | `0.95` to `1.05` | `-0.03em` to `-0.04em` | usually sans | Functional and informational card titles              |
| `card-body`      | `14px` to `16px` | `1.28` to `1.7`  | neutral                | sans         | Card descriptions and supporting text                 |
| `action-label`   | `13px` to `15px` | `1.4` to `1.65`  | `0.08em` to `0.16em`   | sans         | Buttons, read-more links, support labels              |
| `kicker`         | `10px`           | default          | `0.2em`                | `Outfit`     | Eyebrows, metadata, and inline section kickers        |

Notes:

- `section-title` is the strongest stable pattern in the site today.
- `card-title` is the role that most often changes by context, but the current direction favors sans in functional cards.
- Body text is consistent in tone even where exact sizes still vary.

### 3.0.1 Typography Token Naming

Use these naming rules for typography design tokens:

- `--font-family-*` for font families
- `--font-weight-*` for reusable weight tokens
- `--type-{role}-{attribute}` for semantic type tokens

Recommended roles:

- `section-title`
- `section-body`
- `paragraph-body`
- `card-title`
- `card-body`
- `action-label`
- `kicker-inline`
- `kicker-centered`

Recommended attributes:

- `family`
- `size`
- `line-height`
- `tracking`
- `weight`

Examples:

- `--font-family-serif`
- `--font-family-sans`
- `--font-weight-medium`
- `--type-section-title-size`
- `--type-section-title-line-height`
- `--type-section-title-tracking`
- `--type-card-title-size`
- `--type-card-body-line-height`
- `--type-kicker-inline-tracking`
- `--type-kicker-centered-size`
- `--type-action-label-tracking`

Avoid ambiguous names such as:

- `--display-xl-font`
- `--xl-font`
- `--font-display-xl`

## 3.1 Kicker Families

### Hero Kicker

- Use only on dark hero surfaces.
- Structure: horizontal line plus uppercase label.
- Font: `Outfit`.
- Weight: `400`.
- Color: `var(--color-muted-gold)`.
- Size: `10px`.
- Tracking: `0.2em`.
- Leading line: `32px` wide, `1px` high, solid `var(--color-muted-gold)`.
- Keep this variant lighter than section kickers so it stays warm on noir imagery.

### Inline Section Kicker

- Use for left-aligned section intros on light parchment surfaces.
- Structure: horizontal line plus uppercase label.
- Font: `Outfit`.
- Weight: `400`.
- Color: `var(--color-kicker-contrast)`.
- Size: `10px`.
- Tracking: `0.2em`.
- Leading line: `32px` wide, `1px` high, solid `var(--color-kicker-contrast)`.
- Base utilities: `.section-kicker-inline` and `.section-kicker-inline-label`.

Use this family for:

- about / profile split
- contact
- article preview intro
- service page intro
- booking page intro

### Centered Editorial Kicker

- Use for centered section headers and carousel-led editorial blocks.
- No leading line.
- Usually `14px`.
- Usually uses `var(--color-muted-gold)` or a nearby warm accent.

Use this family for:

- testimonials
- feature cards section
- centered editorial sections in general

## 4. Layout and Composition

- Use wide centered containers with generous side padding.
- Default site shell max width is `1336px`.
- Default section padding is `px-4 sm:px-5 md:px-6 lg:px-10` unless a component has a specific visual reason to diverge.
- Default vertical padding for sections that are not full width is `py-16 sm:py-18 md:py-20 lg:py-24`.
- Default content shell class is `mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10`.
- Use this shell for header, footer, section wrappers, and repeated page-level content areas before considering local width exceptions.
- Use narrower containers only when the section intentionally needs a more editorial reading measure or a constrained tool surface.
- Favor spacious vertical rhythm over dense stacking.
- Common section patterns:
  - centered editorial intro followed by cards, carousel, or CTA
  - split layout with text on one side and panel/form/media on the other
- Keep one dominant focal point per section.
- Use asymmetry selectively, not as the default rule.

### 4.1 Shell and Section Widths

- Use `mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10` as the default site shell.
- Use the default shell for page-level sections before introducing a local width exception.
- Use local max-width constraints inside the shell for text measure, intro blocks, forms, and focused panels.
- Full-bleed sections should keep the background full width and place content inside the default shell unless the composition has a deliberate edge-to-edge treatment.
- Avoid defining alternate page shells unless the design system is intentionally updated.

### 4.2 Internal Spacing Rhythm

- Eyebrow to title: `mt-4`.
- Title to supporting copy: `mt-5`.
- Section intro to grid, carousel, list, or framed content: `mt-12 md:mt-14`.
- Card title to card body: `mt-3` for compact cards and `mt-4` for roomier cards.
- Content group to CTA: `mt-8 lg:mt-10`.
- Avoid one-off vertical gaps when one of these rhythms fits the hierarchy.

### 4.3 Grid and Split Gaps

- Dense repeated grids: `gap-3`.
- Standard repeated grids: `gap-5 md:gap-6`.
- Split layouts: `gap-10 lg:gap-14`.
- Wide editorial splits or form/content pairs may use `lg:gap-16` when the section needs stronger separation.
- Carousel slide spacing should stay close to standard grid spacing: `spaceBetween` around `20` on base and `24` from tablet upward.

### 4.4 Full-Bleed Sections

- Full-bleed bands may use their own vertical rhythm when the background, image, or height is the primary composition.
- Hero sections and background-image CTAs do not need to follow the default section `py` scale.
- Content inside full-bleed sections should still use the default horizontal shell unless there is a deliberate edge-to-edge design reason.
- Dark full-bleed bands should preserve noir surfaces, parchment text, and restrained gold accents.

### 4.5 Text Measure Defaults

- Centered intro block: `max-w-[760px]`.
- Centered supporting copy: `max-w-[680px]`.
- Narrow editorial content: `max-w-[860px]`.
- Split-layout title block: `max-w-[760px]`.
- Split-layout body copy: `max-w-[620px]`.
- Focused CTA copy may use `max-w-[860px]` when the text is the section's main visual weight.

## 5. Surface System

### 5.1 Standard Warm Card Family

Use the shared semantic utilities from `app/globals.css` for the default light card family.

- `.card-surface-warm`: static cards and framed panels
- `.card-surface-warm-interactive`: clickable or hoverable cards
- `.card-accent-frame`: compact accent holders for icons, quotes, or similar details

Current baseline tokens:

- `--card-bg-warm: #dac7ab`
- `--card-border-soft: rgba(12, 10, 8, 0.1)`
- `--card-shadow-soft: 0 10px 28px rgba(12, 10, 8, 0.08)`
- `--card-hover-opacity: 0.95`

Use this family for:

- service cards
- testimonial cards
- article preview cards
- hero highlight panels
- form containers when they belong to the same editorial surface family

Rules:

- Do not introduce new parchment or aged-gold values for standard cards unless the section is intentionally outside this family.
- Do not repeat custom border/shadow recipes inline when these utilities already fit.
- Internal layout may vary. Outer surface should stay consistent.
- Inputs inside forms do not need to inherit card styling. The panel container does.

### 5.1.1 Card Sizing and Padding

- Compact card padding: `px-5 py-6`.
- Standard card padding: `p-7`.
- Editorial panel padding: `px-6 py-8 lg:px-10 lg:py-10`.
- Large form or feature panel padding: `px-6 py-8 lg:px-10 lg:py-12`.
- Feature and service cards should generally keep `min-h-[250px]`.
- Article preview cards should generally keep `min-h-[368px]`.
- Testimonial cards should preserve a stable minimum height within the active carousel layout.
- Do not let hover states, badges, labels, or variable copy resize the outer card frame.

### 5.1.2 Border Defaults

- Light card borders should use `var(--card-border-soft)` or `rgba(12, 10, 8, 0.1)`.
- Warm accent borders should usually stay in the `rgba(160, 128, 93, 0.18)` to `rgba(160, 128, 93, 0.24)` range.
- Dark surface borders should usually stay in the `rgba(245, 240, 232, 0.14)` to `rgba(245, 240, 232, 0.22)` range.
- Use borders for hierarchy and separation before adding stronger shadows or new surface colors.

### 5.2 Dark Emphasis Panels

- Use warm noir surfaces for key authority moments, intros, service detail panels, and major contrast breaks.
- Text on dark surfaces should use parchment values.
- Gold accents should remain restrained and editorial.
- Use institutional green only when the surrounding composition needs a legal-authority cue distinct from the noir system.

## 6. Cards and Content Framing

- Repeated content should usually appear as:
  - bordered light cards
  - dark emphasis panels
  - list rows with separators
  - carousel slides that preserve card framing
- Cards should feel separated, not dramatic.
- Padding should feel comfortable and editorial, never cramped.
- Borders and shadows should be soft.
- Corners should remain square by default.
- Do not introduce rounded outer containers or pill treatments unless the design system is intentionally updated first.
- Separation should come from spacing, borders, contrast, and shadow, not from `border-radius`.

## 7. Actions

- Primary CTA: warm gold filled button with subtle lift or shadow increase.
- Secondary CTA: text or bordered treatment, usually uppercase, often paired with a small arrow.
- Keep one primary action per section when possible.
- Avoid competing CTA treatments inside the same block.

| Family                   | Preview                                                                                                                                                                                                                                                                                               | Typical use                         |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| Primary Gold CTA         | <span style="display:inline-flex;align-items:center;gap:8px;padding:10px 16px;background:linear-gradient(180deg,#e8d4a8 0%,#c9a96e 100%);color:#0c0a08;font-size:12px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;box-shadow:0 18px 36px rgba(201,169,110,0.18);">Agendar ↗</span> | Primary conversion                  |
| Solid Dark CTA           | <span style="display:inline-flex;align-items:center;gap:8px;padding:10px 16px;background:#0c0a08;color:#f5f0e8;font-size:12px;font-weight:500;letter-spacing:0.08em;text-transform:uppercase;">Enviar</span>                                                                                          | Submit and confirm actions          |
| Light Outline CTA        | <span style="display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border:1px solid rgba(201,169,110,0.52);color:#8f744b;font-size:12px;font-weight:500;letter-spacing:0.08em;text-transform:uppercase;background:transparent;">Ver todos ↗</span>                                         | Secondary actions on light surfaces |
| Dark-Surface Outline CTA | <span style="display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border:1px solid rgba(245,240,232,0.75);color:#f5f0e8;font-size:12px;font-weight:500;letter-spacing:0.08em;text-transform:uppercase;background:transparent;">Contato</span>                                             | Secondary actions on dark surfaces  |

### 7.1 Action Families

#### Primary Gold CTA

- Gold gradient fill
- Dark text
- Soft gold shadow
- Hover with slight lift or shadow increase

Usage: Use for primary conversion actions only

#### Solid Dark CTA

- `var(--color-noir)` background
- light text
- no promotional gradient
- hover by opacity, not by dramatic motion

Usage: Use for functional actions such as submit, confirm, or service-flow continuation

#### Light Outline CTA

- Transparent background
- muted gold border
- gold accent text
- soft warm hover wash

Usage: Use for secondary actions on light surfaces

#### Dark-Surface Outline CTA

- Transparent background
- light border
- light text
- hover remains restrained

Usage: Use on dark backgrounds only

#### Warm Text Action

- No border
- no background
- gold accent text
- uppercase
- usually paired with a small arrow

Usage: Use inside cards and lighter editorial contexts

#### Dark Text Action

- No border
- no background
- noir or institutional green text
- uppercase
- usually paired with a small arrow

Usage: Use for section-closing navigation or quieter directional actions

#### Observed Variant

- There is also a light-surface outline action with dark border and gold text.
- Treat it as an observed variant, not a core family, until it is intentionally standardized.

## 8. Interaction

- Motion should be low-intensity and service-oriented.
- Prefer opacity, subtle translation, icon drift, or small shadow changes.
- Avoid expressive animation, glassmorphism, or attention-seeking motion systems.
- Interactive cards should use `.card-surface-warm-interactive` when they belong to the standard warm card family.
- Card hover should adjust opacity, soft shadow, or subtle translation, not introduce a new structural color.
- Do not use scale as the default hover treatment for buttons, cards, or panels.

### 8.1 Default CTA Hover

- Button hover motion should use a restrained upward shift of `translateY(-1px)`.
- Use `200ms ease` as the default timing for hover motion.
- Filled CTAs may combine the upward shift with a soft shadow increase.
- Outline or text-first CTAs should keep the same upward shift without introducing dramatic scaling.
- When an action uses only opacity on hover today, prefer migrating it toward this shared motion standard when visually appropriate.

### 8.2 Directional Icon Hover

- Textual and secondary actions that use a trailing arrow should animate the icon, not the whole label block.
- The default icon motion is a short horizontal drift to the right using `translateX`.
- Use `group-hover:translate-x-1` with `transition-transform duration-200`.
- Keep the motion restrained and directional. Do not use bounce, rotation, or scale for these arrows.
- This pattern is preferred for:
  - warm text actions
  - dark text actions
  - section-level directional links
  - service-card and article-card navigation

## 9. Imagery

- Photography is supportive, not mandatory.
- Typical uses:
  - professional portrait
  - article cover image
  - background image behind a high-contrast CTA
- Do not force image-heavy layouts where typography and surfaces already carry the section.

## 10. Do

- Start sections with an uppercase eyebrow when framing helps comprehension.
- Use serif headlines to carry authority and identity.
- Prefer warm neutral surfaces for cards, panels, and article containers.
- Keep service, testimonial, article, and contact content inside clear framed containers.
- Let spacing establish hierarchy before adding more styling.

## 11. Don't

- Don't introduce bright or highly saturated new brand colors.
- Don't flatten the UI into generic white SaaS panels.
- Don't replace serif display hierarchy with fully utilitarian headings.
- Don't overload sections with multiple primary focal points.
- Don't invent one-off card surfaces when the shared family already applies.
- Don't force imagery or decorative systems where the product does not need them.

## 12. Default Decision Rule

When creating a new section or component:

1. Start from the existing palette tokens.
2. Use the standard warm card family unless there is a clear reason to use a dark emphasis panel.
3. Keep the eyebrow, headline, support-copy rhythm unless the section is intentionally minimal.
4. If a new treatment cannot be justified by these rules, it should not be treated as native by default.
