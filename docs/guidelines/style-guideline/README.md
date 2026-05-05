# Frontend Style Guideline

## Purpose

Map the implemented frontend style into a reusable guideline for future UI work without re-inspecting the whole site.

## Scope

This guideline describes recurring visual behavior only.
It does not define architecture, components, props, folder structure, or redesign directions.

## Source of Truth

- Homepage sections in [`app/page.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/page.tsx)
- Service flow in [`app/components/services-page-content.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/services-page-content.tsx)
- Articles index in [`app/components/articles-index-client.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/articles-index-client.tsx)
- Article detail in [`app/artigos/[slug]/page.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/artigos/[slug]/page.tsx)
- Contact and booking flows in [`app/components/contact-section.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/contact-section.tsx) and [`app/components/consultation-booking-page-content.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/consultation-booking-page-content.tsx)
- Shared global styling in [`app/globals.css`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/globals.css), [`app/components/site-header.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/site-header.tsx), and [`app/components/site-footer.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/site-footer.tsx)

## Method

- Consolidate only patterns repeated across major surfaces.
- Treat isolated treatments as exceptions, not rules.
- Mark mixed areas explicitly instead of normalizing them into a fake system.
- Prefer the fewest rules that explain the most implemented screens.

## Use

- Read [`GUIDELINE.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/style-guideline/GUIDELINE.md) before creating new pages or sections.
- Read [`STYLE_MIGRATION.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/style-guideline/STYLE_MIGRATION.md) when you need to know which areas already follow the guideline.
- Preserve dominant patterns first.
- Use mixed areas conditionally and only when the surrounding page already supports them.
- If a new idea cannot be justified by the guideline, it should not be treated as native by default.

## Notes

- The document is intentionally compressed for repeated agent reuse.
- Rules were derived from repeated frontend behavior, not from preferred design theory.
