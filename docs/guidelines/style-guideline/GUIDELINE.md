# Style Guideline

Lean source of truth for visual defaults. Migration status lives in [`STYLE_MIGRATION.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/style-guideline/STYLE_MIGRATION.md).

## Direction

- Tone: formal, calm, editorial, premium-leaning.
- Default emphasis: typography, spacing, warm contrast, restrained borders.
- Core surface logic: noir authority surfaces, parchment text/surfaces, muted gold accents.
- Green is secondary authority, not the dominant surface color.

## Palette

| Role            | Token                     | Value                   | Use                                              |
| --------------- | ------------------------- | ----------------------- | ------------------------------------------------ |
| Noir            | `--color-noir`            | `#0c0a08`               | Hero, overlays, footer, dark panels              |
| Noir overlay    | `--color-noir-overlay`    | `rgb(12 10 8)`          | Alpha overlays, `0.52` to `0.95`                 |
| Dark brown      | `--color-dark-brown`      | `rgba(12, 10, 8, 0.92)` | Deep brown/noir editorial section backgrounds    |
| Parchment       | `--color-parchment`       | `#f5f0e8`               | Text on dark surfaces                            |
| Muted gold      | `--color-muted-gold`      | `#c9a96e`               | Kicker lines, metadata, dividers, icons          |
| Gold highlight  | `--color-gold-highlight`  | `#e8d4a8`               | Hero emphasis and selected accents               |
| Kicker contrast | `--color-kicker-contrast` | `#6f512f`               | Light-surface kickers, dividers, secondary links |
| Trust green     | `--color-trust`           | `#24443e`               | Secondary authority and form submit states       |
| Background      | `--color-background`      | `#f5f0e8`               | Main light page background                       |
| Document        | `--color-document`        | `#ede2d2`               | Article/editorial light panels                   |
| Warm card       | `--card-bg-warm`          | `#dac7ab`               | Standard cards and framed panels                 |

Do not introduce bright or saturated brand colors.

## Typography

| Role             | Size             | Line Height      | Tracking               | Family               |
| ---------------- | ---------------- | ---------------- | ---------------------- | -------------------- |
| `section-title`  | `52px` to `58px` | `0.9` to `0.96`  | `-0.04em` to `-0.05em` | `Cormorant Garamond` |
| `section-body`   | `18px` to `19px` | `1.6` to `1.75`  | neutral                | `Outfit`             |
| `paragraph-body` | `15px` to `17px` | `1.45` to `1.8`  | neutral                | `Outfit`             |
| `card-title`     | `23px` to `35px` | `0.95` to `1.05` | `-0.03em` to `-0.04em` | usually `Outfit`     |
| `card-body`      | `14px` to `16px` | `1.28` to `1.7`  | neutral                | `Outfit`             |
| `action-label`   | `13px` to `15px` | `1.4` to `1.65`  | `0.08em` to `0.16em`   | `Outfit`             |
| `kicker`         | `10px`           | default          | `0.2em`                | `Outfit`             |

- Serif is default for major headings, featured titles, and editorial emphasis.
- Sans is default for body, metadata, labels, navigation, forms, and utility content.
- Token naming: `--font-family-*`, `--font-weight-*`, `--type-{role}-{attribute}`.

## Kickers

| Family           | Structure                   | Color                     | Use                            |
| ---------------- | --------------------------- | ------------------------- | ------------------------------ |
| Hero             | 32px line + uppercase label | `--color-muted-gold`      | Dark hero surfaces             |
| Standard section | Uppercase label, no line    | `--color-kicker-contrast` | Light-surface section intros   |
| Dark surface     | Uppercase label, no line    | `--color-muted-gold`      | Dark editorial panels and CTAs |

Use `.type-kicker-centered` for standard section kickers, including left-aligned section intros with `text-left`. Reserve inline line-based kickers for legacy or intentionally exceptional compositions.

## Layout

| Default                           | Value                                                         |
| --------------------------------- | ------------------------------------------------------------- |
| Site shell                        | `mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10` |
| Section horizontal padding        | `px-4 sm:px-5 md:px-6 lg:px-10`                               |
| Standard section vertical padding | `py-16 sm:py-18 md:py-20 lg:py-24`                            |
| Centered intro                    | `max-w-[760px]`                                               |
| Centered supporting copy          | `max-w-[680px]`                                               |
| Narrow editorial content          | `max-w-[860px]`                                               |
| Split title block                 | `max-w-[760px]`                                               |
| Split body copy                   | `max-w-[620px]`                                               |

- Use the default shell for page-level sections before local width exceptions.
- Full-bleed sections keep backgrounds full width; content still uses the default shell unless deliberately edge-to-edge.
- Hero sections and background-image CTAs may use composition-specific height and vertical rhythm.

## Spacing

| Relationship               | Default                 |
| -------------------------- | ----------------------- |
| Eyebrow to title           | `mt-4`                  |
| Title to supporting copy   | `mt-5`                  |
| Section intro to content   | `mt-12 md:mt-14`        |
| Compact card title to body | `mt-3`                  |
| Roomier card title to body | `mt-4`                  |
| Content group to CTA       | `mt-8 lg:mt-10`         |
| Dense repeated grid        | `gap-3`                 |
| Standard repeated grid     | `gap-5 md:gap-6`        |
| Split layout               | `gap-10 lg:gap-14`      |
| Wide split/form pair       | `lg:gap-16`             |
| Carousel slide spacing     | `20` base, `24` tablet+ |

## Surfaces and Cards

| Item                            | Default                          |
| ------------------------------- | -------------------------------- |
| Static warm card                | `.card-surface-warm`             |
| Interactive warm card           | `.card-surface-warm-interactive` |
| Accent holder                   | `.card-accent-frame`             |
| Compact card padding            | `px-5 py-6`                      |
| Standard card padding           | `p-7`                            |
| Editorial panel padding         | `px-6 py-8 lg:px-10 lg:py-10`    |
| Large panel padding             | `px-6 py-8 lg:px-10 lg:py-12`    |
| Feature/service card min height | `min-h-[250px]`                  |
| Article preview card min height | `min-h-[368px]`                  |
| Medium card shadow              | `var(--card-shadow-md)`          |
| Small button shadow             | `var(--button-shadow-sm)`        |

Card tokens:

- `--card-bg-warm: #dac7ab`
- `--card-border-soft: rgba(12, 10, 8, 0.1)`
- `--card-shadow-soft: 0 10px 28px rgba(12, 10, 8, 0.08)`
- `--card-shadow-md: 0 10px 24px rgba(12, 10, 8, 0.18), 0 2px 6px rgba(12, 10, 8, 0.12)`
- `--button-shadow-sm: 0 8px 18px rgba(12, 10, 8, 0.12), 0 1px 3px rgba(12, 10, 8, 0.1)`
- `--card-hover-opacity: 0.95`

Border defaults:

- Light card: `var(--card-border-soft)` or `rgba(12, 10, 8, 0.1)`.
- Warm accent: `rgba(160, 128, 93, 0.18)` to `rgba(160, 128, 93, 0.24)`.
- Dark surface: `rgba(245, 240, 232, 0.14)` to `rgba(245, 240, 232, 0.22)`.

Cards stay square by default. Separation comes from spacing, border, contrast, and soft shadow.

## Actions

| Family                   | Treatment                                       | Use                                 |
| ------------------------ | ----------------------------------------------- | ----------------------------------- |
| Primary gold CTA         | Gold gradient, dark text, soft gold shadow      | Primary conversion                  |
| Solid dark CTA           | Noir background, parchment text                 | Submit and confirm actions          |
| Light outline CTA        | Transparent, muted gold border/text             | Secondary actions on light surfaces |
| Dark-surface outline CTA | Transparent, parchment border/text              | Secondary actions on dark surfaces  |
| Warm text action         | No border/background, gold text, arrow          | Cards and light editorial contexts  |
| Dark text action         | No border/background, noir or green text, arrow | Quieter directional actions         |

- Keep one primary action per section when possible.
- Avoid competing CTA treatments inside the same block.
- Button-style CTAs should use the small button shadow, `var(--button-shadow-sm)`, unless the action is intentionally rendered as a text-only link or uses the primary gold CTA treatment, which keeps its own gold shadow. Keep `var(--card-shadow-md)` for cards and media previews.
- Dark-surface outline CTA hover fills with `--color-parchment`, changes text to `--color-dark-brown`, keeps the border parchment, and does not translate vertically. Use this as the default outline behavior for dark image CTAs and header-style contact actions.

## Interaction

- Motion is low-intensity: opacity, `translateY(-1px)`, icon drift, or soft shadow changes.
- Default timing: `200ms ease`.
- Arrow hover: `group-hover:translate-x-1` with `transition-transform duration-200`.
- Outline CTA hover changes background, border, and text color only; avoid `translateY` on outline CTAs.
- Pressable behavior is reserved for buttons and button-style CTAs. These controls should remove their button shadow on `:active` to create a clear click impression; do not apply pressable shadow behavior to media previews or other generic clickable surfaces.
- Do not use scale as the default hover treatment.
- Card hover adjusts opacity, soft shadow, or subtle translation; do not introduce structural colors.

## Imagery

- Photography is supportive, not mandatory.
- Preferred uses: professional portrait, article cover, background image behind high-contrast CTA.
- Do not force image-heavy layouts where typography and surfaces carry the section.

## Decision Rule

1. Use existing palette tokens.
2. Use the default shell and spacing scale.
3. Use the standard warm card family unless a dark emphasis panel is justified.
4. Preserve eyebrow, headline, support-copy rhythm unless the section is intentionally minimal.
5. Treat unjustified one-off styling as non-native.
