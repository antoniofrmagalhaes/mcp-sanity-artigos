# Style Migration

## Purpose

Track adoption of the style guideline across the app in a human-readable way.

This file records implementation status only. Default style values belong in [`GUIDELINE.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/style-guideline/GUIDELINE.md).

## Snapshot

| Metric                     | Status                                                                                                                            |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Last updated               | 2026-05-11                                                                                                                        |
| Standardized visual areas  | Home; About; Services; Contact; Booking; Articles index; Article detail; Press; Privacy and cookies; Not found; header and footer |
| App visual-area coverage   | 11 of 12 mapped areas                                                                                                             |
| App visual-area percentage | 92%                                                                                                                               |
| Home component coverage    | 8 of 8 mapped active home components                                                                                              |
| Home component percentage  | 100%                                                                                                                              |
| About component coverage   | 4 of 4 mapped active about components                                                                                             |
| About component percentage | 100%                                                                                                                              |
| Main standardized rule     | Default shell, section spacing, palette tokens, unified section kickers, and editorial dark CTAs                                  |
| Main remaining work        | Remaining utility pages                                                                                                           |

These percentages are manual migration snapshots, not automated code coverage metrics. App visual-area coverage counts product areas. Home component coverage counts active home components that own shell or section-level spacing.

## Adoption By Area

| Area                | Status       | Coverage | Notes                                                                                                                                 |
| ------------------- | ------------ | -------: | ------------------------------------------------------------------------------------------------------------------------------------- |
| Home                | Standardized |     100% | Active home sections use default shell/rhythm and unified section kicker style where applicable.                                      |
| About               | Standardized |     100% | About sections use default shell/rhythm, unified kickers, shared text colors, dark book panel, and image CTA.                         |
| Services            | Standardized |     100% | Uses pattern page surface, default shell/rhythm, header offset, unified kickers, noir/dark surfaces, image CTA, and standard shadows. |
| Contact             | Standardized |     100% | Uses default shell/rhythm, header offset, noir text, standardized warm form panel, and button/card shadows.                           |
| Booking             | Standardized |     100% | Uses pattern surface, header offset, default shell/rhythm, unified kicker, noir text, standardized warm form panel, and split gaps.   |
| Articles index      | Standardized |     100% | Uses default shell/rhythm, dark editorial hero surface, unified kickers, noir text, and standardized cards.                           |
| Article detail      | Standardized |     100% | Uses top offset, default shell, patterned background, standardized article sheet, noir text, and topic nav.                           |
| Press               | Standardized |     100% | Uses default shell/rhythm, dark editorial hero surface, unified kickers, noir text, and restrained media list.                        |
| Privacy and cookies | Standardized |     100% | Uses header offset, dark editorial hero surface, default shell/rhythm, unified kickers, noir text, and standardized cards.            |
| Header and footer   | Standardized |     100% | Active global chrome uses the default shell width and horizontal padding.                                                             |
| Not found           | Standardized |     100% | Uses header offset, default shell/rhythm, unified kicker, noir text, standardized CTAs, and warm cards.                               |
| Utility pages       | Pending      |       0% | Remaining utility pages should be migrated after primary user-facing pages.                                                           |

## Standardized Home Components

| Component                           | Shell                                 | Vertical Spacing                  | Status |
| ----------------------------------- | ------------------------------------- | --------------------------------- | ------ |
| `SharedProfileIntroSection` on home | Default shell                         | Default rhythm and unified kicker | Done   |
| `HomeFeatureCardsSection`           | Default shell                         | Default section rhythm            | Done   |
| `HomeBackgroundCtaSection`          | Default shell inside full-bleed image | Composition-specific height       | Done   |
| `HomeTestimonialCarouselSection`    | Default shell                         | Default section rhythm            | Done   |
| `HomeArticlePreviewCarouselSection` | Default shell                         | Default rhythm and unified kicker | Done   |
| `HomeTexturedMessageBand`           | Default content padding               | Full-bleed band rhythm            | Done   |
| `HomeFaqSection`                    | Default shell                         | Default section rhythm            | Done   |
| `HomeSectionDivider`                | Default shell                         | Divider-specific rhythm           | Done   |

## Standardized About Components

| Component                   | Shell/Surface                         | Visual Standardization                                        | Status |
| --------------------------- | ------------------------------------- | ------------------------------------------------------------- | ------ |
| `SharedProfileIntroSection` | Default shell                         | First-section noir text, body color, and unified kicker       | Done   |
| `AboutBookSection`          | Default shell on dark brown surface   | Parchment body text, muted-gold unified kicker, dark borders  | Done   |
| `AboutPresenceSection`      | Default shell                         | Intro text and kicker aligned to first-section system         | Done   |
| `AboutCtaSection`           | Default shell with full-image CTA box | Dark overlay, parchment text, muted-gold unified kicker, CTAs | Done   |

## Standardized Article Components

| Component             | Shell/Surface                       | Visual Standardization                                                 | Status |
| --------------------- | ----------------------------------- | ---------------------------------------------------------------------- | ------ |
| `ArticlesIndexClient` | Default shell and dark hero surface | Top offset, unified kickers, noir text, standardized cards and filters | Done   |
| Article detail page   | Default shell with article sheet    | Top offset, patterned background, sheet spacing, noir text, topic nav  | Done   |

## Standardized Contact Components

| Component        | Shell/Surface                  | Visual Standardization                                                                    | Status |
| ---------------- | ------------------------------ | ----------------------------------------------------------------------------------------- | ------ |
| `ContactSection` | Default shell and warm surface | Header offset, default section rhythm, noir text, unified kicker, standardized form panel | Done   |

## Standardized Booking Components

| Component                        | Shell/Surface                                 | Visual Standardization                                                                                  | Status |
| -------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------ |
| `ConsultationBookingPageContent` | Pattern page, default shell, and warm surface | Header offset, default section rhythm, noir text, unified kicker, standardized warm form panel and gaps | Done   |

## Standardized Services Components

| Component                           | Shell/Surface                            | Visual Standardization                                                                                                         | Status |
| ----------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------ |
| `ServicesMainSection`               | Pattern page, default shell, dark detail | Header offset, client-approved copy, default section rhythm, unified kicker, noir cards, dark-brown detail panel               | Done   |
| `ServicesCtaSection`                | Full-bleed image CTA                     | Background image, noir overlay for contrast, parchment text, muted-gold kicker, dark-surface outline CTA with hover transition | Done   |
| `ServicesStructuredApproachSection` | Default shell and warm cards             | Client-approved methodology copy, default split gaps, noir text, unified kicker, standardized warm cards and shadows           | Done   |

## Standardized Utility Components

| Component           | Shell/Surface                    | Visual Standardization                                                        | Status |
| ------------------- | -------------------------------- | ----------------------------------------------------------------------------- | ------ |
| `app/not-found.tsx` | Default shell and patterned page | Header offset, default section rhythm, noir text, unified kicker, CTAs, cards | Done   |

## Standardized Policy Components

| Component          | Shell/Surface                       | Visual Standardization                                                                                          | Status |
| ------------------ | ----------------------------------- | --------------------------------------------------------------------------------------------------------------- | ------ |
| `PolicyPageLayout` | Default shell and dark hero surface | Header offset, default section rhythm, unified kickers, noir text, standardized warm/document cards and anchors | Done   |

## Pending Visual Areas

| Priority | Area          | Migration Target     | Why It Matters                                                      |
| -------: | ------------- | -------------------- | ------------------------------------------------------------------- |
|        4 | Utility pages | Case-by-case cleanup | Includes remaining utility pages such as the studio fallback state. |

## Migration Checklist

| Check                 | Target                                                                                            |
| --------------------- | ------------------------------------------------------------------------------------------------- |
| Site shell            | `mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10`                                     |
| Standard section `py` | `py-16 sm:py-18 md:py-20 lg:py-24`                                                                |
| Full-bleed content    | Keep background full width; place content in the default shell unless intentionally edge-to-edge. |
| Intro spacing         | Eyebrow to title `mt-4`; title to supporting copy `mt-5`; intro to content `mt-12 md:mt-14`.      |
| Card spacing          | Compact `px-5 py-6`; standard `p-7`; larger panels `px-6 py-8 lg:px-10 lg:py-10`.                 |
| Grid spacing          | Dense `gap-3`; standard `gap-5 md:gap-6`; split `gap-10 lg:gap-14`.                               |
| Borders               | Prefer guideline border ranges before introducing new border colors.                              |
| Interaction           | Preserve restrained hover behavior; avoid scale as the default hover treatment.                   |

## Update Rules

| When                                     | What To Update                                                                                      |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------- |
| A visual area is migrated                | Update the area status, coverage, and notes.                                                        |
| A new page-level visual area is added    | Add it to `Adoption By Area` with its initial status.                                               |
| A default style value changes            | Update `GUIDELINE.md` first, then update this migration file if the change affects adoption status. |
| A legacy exception is intentionally kept | Record the reason in the relevant area notes instead of treating it as a new default.               |
