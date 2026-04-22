# Style Guideline

## 1. Visual Direction

- Tone: formal, calm, editorial, premium-leaning.
- Primary contrast: dark green authority surfaces over warm neutral backgrounds.
- Accent behavior: gold/sand supports hierarchy, never dominates the page.
- Default emphasis: typography, spacing, surface contrast, and restrained borders.

## 2. Palette

| Role             | Preview                                                                                                     | Token                  | Value     | Use                                                 |
| ---------------- | ----------------------------------------------------------------------------------------------------------- | ---------------------- | --------- | --------------------------------------------------- |
| Authority        | <span style="display:inline-block;width:18px;height:18px;border:1px solid #ccc;background:#24443e;"></span> | `--color-trust`        | `#24443e` | Header, footer, dark panels, emphasis bands         |
| Secondary dark   | <span style="display:inline-block;width:18px;height:18px;border:1px solid #ccc;background:#365650;"></span> | `--color-lightness`    | `#365650` | Secondary dark text and support content             |
| Gold accent      | <span style="display:inline-block;width:18px;height:18px;border:1px solid #ccc;background:#a0805d;"></span> | `--color-elegance`     | `#a0805d` | Labels, icons, secondary actions                    |
| Sand accent      | <span style="display:inline-block;width:18px;height:18px;border:1px solid #ccc;background:#cbaa8b;"></span> | `--color-humanity`     | `#cbaa8b` | Dividers, soft accents, hover borders               |
| Light text       | <span style="display:inline-block;width:18px;height:18px;border:1px solid #ccc;background:#f7f4ef;"></span> | `--color-transparency` | `#f7f4ef` | Text on dark surfaces                               |
| Page background  | <span style="display:inline-block;width:18px;height:18px;border:1px solid #ccc;background:#f7f1e8;"></span> | `--color-background`   | `#f7f1e8` | Main page background                                |
| Document surface | <span style="display:inline-block;width:18px;height:18px;border:1px solid #ccc;background:#f2f0ed;"></span> | `--color-document`     | `#f2f0ed` | Article document sheet and related navigation panel |
| Standard card    | <span style="display:inline-block;width:18px;height:18px;border:1px solid #ccc;background:#e8dccb;"></span> | `--card-bg-warm`       | `#e8dccb` | Standard light cards and framed panels              |

Notes:

- Yes, Markdown can represent palette previews. In this file, HTML `span` swatches are used because they render well in GitHub-style Markdown.
- If a renderer strips HTML, keep the `Token` and `Value` columns as the fallback source of truth.

## 3. Typography

- Serif is the default for major headings, featured titles, and editorial emphasis.
- Sans-serif is the default for body text, metadata, labels, navigation, forms, and utility content.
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
| `kicker`         | `12px` to `14px` | default          | `0.28em` to `0.34em`   | sans         | Eyebrows, metadata, and section kickers               |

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

### Inline Section Kicker

- Use for left-aligned section intros.
- Structure: horizontal line plus uppercase label.
- Color: `var(--color-elegance)`.
- Size: `12px`.
- Tracking: `0.32em`.
- Base utilities: `.section-kicker-inline` and `.section-kicker-inline-label`.

Use this family for:

- hero
- about / profile split
- contact
- article preview intro
- service page intro
- booking page intro

### Centered Editorial Kicker

- Use for centered section headers and carousel-led editorial blocks.
- No leading line.
- Usually `14px`.
- Usually uses `var(--color-humanity)` or a nearby warm accent.

Use this family for:

- testimonials
- feature cards section
- centered editorial sections in general

## 4. Layout and Composition

- Use wide centered containers with generous side padding.
- Favor spacious vertical rhythm over dense stacking.
- Common section patterns:
  - centered editorial intro followed by cards, carousel, or CTA
  - split layout with text on one side and panel/form/media on the other
- Keep one dominant focal point per section.
- Use asymmetry selectively, not as the default rule.

## 5. Surface System

### 5.1 Standard Warm Card Family

Use the shared semantic utilities from `app/globals.css` for the default light card family.

- `.card-surface-warm`: static cards and framed panels
- `.card-surface-warm-interactive`: clickable or hoverable cards
- `.card-accent-frame`: compact accent holders for icons, quotes, or similar details

Current baseline tokens:

- `--card-bg-warm: #e8dccb`
- `--card-border-soft: rgba(36, 68, 62, 0.08)`
- `--card-shadow-soft: 0 8px 24px rgba(15, 23, 42, 0.04)`
- `--card-hover-opacity: 0.95`

Use this family for:

- service cards
- testimonial cards
- article preview cards
- hero highlight panels
- form containers when they belong to the same editorial surface family

Rules:

- Do not introduce new beige values for standard cards unless the section is intentionally outside this family.
- Do not repeat custom border/shadow recipes inline when these utilities already fit.
- Internal layout may vary. Outer surface should stay consistent.
- Inputs inside forms do not need to inherit card styling. The panel container does.

### 5.2 Dark Emphasis Panels

- Use dark green surfaces for key authority moments, intros, service detail panels, and major contrast breaks.
- Text on dark surfaces should use light values from the transparency family.
- Gold/sand accents should remain restrained.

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

| Family                   | Preview                                                                                                                                                                                                                                                                                              | Typical use                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| Primary Gold CTA         | <span style="display:inline-flex;align-items:center;gap:8px;padding:10px 16px;background:linear-gradient(180deg,#f0c688 0%,#dfac66 100%);color:#24443e;font-size:12px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;box-shadow:0 4px 10px rgba(223,172,102,0.22);">Agendar ↗</span> | Primary conversion                  |
| Solid Dark CTA           | <span style="display:inline-flex;align-items:center;gap:8px;padding:10px 16px;background:#24443e;color:#f7f4ef;font-size:12px;font-weight:500;letter-spacing:0.08em;text-transform:uppercase;">Enviar</span>                                                                                         | Submit and confirm actions          |
| Light Outline CTA        | <span style="display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border:1px solid rgba(160,128,93,0.44);color:#a0805d;font-size:12px;font-weight:500;letter-spacing:0.08em;text-transform:uppercase;background:transparent;">Ver todos ↗</span>                                         | Secondary actions on light surfaces |
| Dark-Surface Outline CTA | <span style="display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border:1px solid #f7f4ef;color:#f7f4ef;font-size:12px;font-weight:500;letter-spacing:0.08em;text-transform:uppercase;background:transparent;">Contato</span>                                                           | Secondary actions on dark surfaces  |

### 7.1 Action Families

#### Primary Gold CTA

- Gold gradient fill
- Dark text
- Soft gold shadow
- Hover with slight lift or shadow increase

Usage: Use for primary conversion actions only

#### Solid Dark CTA

- `var(--color-trust)` background
- light text
- no promotional gradient
- hover by opacity, not by dramatic motion

Usage: Use for functional actions such as submit, confirm, or service-flow continuation

#### Light Outline CTA

- Transparent background
- warm gold/sand border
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
- dark green text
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
