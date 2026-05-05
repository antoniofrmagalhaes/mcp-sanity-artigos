# Style Migration

## Purpose

Track adoption of the style guideline across the app in a human-readable way.

This file records implementation status only. Default style values belong in [`GUIDELINE.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/style-guideline/GUIDELINE.md).

## Snapshot

| Metric                     | Status                                                                          |
| -------------------------- | ------------------------------------------------------------------------------- |
| Last updated               | 2026-05-05                                                                      |
| Standardized visual area   | Home                                                                            |
| App visual-area coverage   | 1 of 12 mapped areas                                                            |
| App visual-area percentage | 8%                                                                              |
| Home component coverage    | 8 of 8 mapped active home components                                            |
| Home component percentage  | 100%                                                                            |
| Main standardized rule     | Default shell and section spacing                                               |
| Main remaining work        | Internal pages, global chrome, policy/editorial pages, and legacy home variants |

These percentages are manual migration snapshots, not automated code coverage metrics. App visual-area coverage counts product areas. Home component coverage counts active home components that own shell or section-level spacing.

## Adoption By Area

| Area                        | Status       | Coverage | Notes                                                                                  |
| --------------------------- | ------------ | -------: | -------------------------------------------------------------------------------------- |
| Home                        | Standardized |     100% | Active home sections use the default shell and section spacing rules where applicable. |
| About                       | Pending      |       0% | Uses older shell widths and vertical scales in about-specific sections.                |
| Services                    | Pending      |       0% | Uses older `max-w-[1280px]`, horizontal padding, and section spacing patterns.         |
| Contact                     | Pending      |       0% | Uses older shell and form-section spacing.                                             |
| Booking                     | Pending      |       0% | Uses older shell and split-layout spacing.                                             |
| Articles index              | Pending      |       0% | Uses older shell and list/grid spacing.                                                |
| Article detail              | Pending      |       0% | Uses editorial page constraints that need a separate review before migration.          |
| Press                       | Pending      |       0% | Uses older shell and section spacing.                                                  |
| Privacy and cookies         | Pending      |       0% | Uses older shell and policy-page spacing.                                              |
| Header and footer           | Pending      |       0% | Need review against the default shell when global chrome is revisited.                 |
| Not found and utility pages | Pending      |       0% | Should be migrated after primary user-facing pages.                                    |
| Legacy or inactive variants | Pending      |       0% | Includes inactive home variants and experimental pages.                                |

## Standardized Home Components

| Component                           | Shell                                 | Vertical Spacing            | Status |
| ----------------------------------- | ------------------------------------- | --------------------------- | ------ |
| `SharedProfileIntroSection` on home | Default shell                         | Default section rhythm      | Done   |
| `HomeFeatureCardsSection`           | Default shell                         | Default section rhythm      | Done   |
| `HomeBackgroundCtaSection`          | Default shell inside full-bleed image | Composition-specific height | Done   |
| `HomeTestimonialCarouselSection`    | Default shell                         | Default section rhythm      | Done   |
| `HomeArticlePreviewCarouselSection` | Default shell                         | Default section rhythm      | Done   |
| `HomeTexturedMessageBand`           | Default content padding               | Full-bleed band rhythm      | Done   |
| `HomeFaqSection`                    | Default shell                         | Default section rhythm      | Done   |
| `HomeSectionDivider`                | Default shell                         | Divider-specific rhythm     | Done   |

## Pending Visual Areas

| Priority | Area                       | Migration Target                              | Why It Matters                                                                |
| -------: | -------------------------- | --------------------------------------------- | ----------------------------------------------------------------------------- |
|        1 | Header and footer          | Default shell                                 | Global chrome appears on every page and should anchor the site grid.          |
|        2 | About page                 | Default shell and section rhythm              | It is a core institutional page with multiple legacy section patterns.        |
|        3 | Services page              | Default shell, card spacing, split gaps       | It carries the main service hierarchy and conversion path.                    |
|        4 | Contact and booking        | Default shell, form panel spacing, split gaps | Forms need consistent alignment and comfortable reading rhythm.               |
|        5 | Articles index             | Default shell, list/card spacing              | Content discovery should align with the editorial system.                     |
|        6 | Article detail             | Editorial shell review                        | Article pages need a deliberate reading measure before blanket migration.     |
|        7 | Policy pages               | Default shell and policy content rhythm       | Lower priority, but they should not preserve arbitrary legacy widths forever. |
|        8 | Utility and inactive pages | Case-by-case cleanup                          | Includes not-found, test, studio, and inactive home variants.                 |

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
