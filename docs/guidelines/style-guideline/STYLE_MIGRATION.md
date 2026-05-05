# Style Migration

## Purpose

Track which parts of the app already follow the style guideline and which areas still need migration.

This file records implementation status only. Default style values belong in [`GUIDELINE.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/style-guideline/GUIDELINE.md).

## Standardized

- Home sections use the default site shell: `mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10`.
- Home sections that are not full width use the default vertical rhythm: `py-16 sm:py-18 md:py-20 lg:py-24`.

## Pending Migration

- Internal pages may still contain legacy or contextual shell widths and horizontal padding.
- Internal page sections may still contain older vertical padding scales.
- Header and footer should be reviewed against the default site shell when their layout is next touched.
- Full-bleed bands, heroes, and media-led CTAs should be reviewed case by case, preserving deliberate composition-specific spacing where justified.

## Migration Rule

When a page or section is revisited for visual work, migrate its shell and section spacing toward the current guideline unless the component has a clear composition-specific exception.
