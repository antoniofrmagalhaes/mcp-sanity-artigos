# Style Configuration Guideline

## Purpose
Document the technical style-configuration system: where variants are defined, how F1 opens the control panel, how selections are applied in the UI, and how presets persist.

## Scope
This guideline is operational and code-oriented.
It does not replace visual style rules from `style-guideline`.

## Source of Truth
- Preset schema and section definitions: [`app/home-layout/config.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/config.ts)
- Preset normalization and parsing: [`app/home-layout/preset.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/preset.ts)
- Runtime state and persistence: [`app/home-layout/context.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/context.tsx)
- F1 control panel: [`app/home-layout/home-layout-control.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/home-layout-control.tsx)
- Home section registry and rendering: [`app/home-layout/home-section-registry.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/home-section-registry.tsx), [`app/home-layout/home-layout-renderer.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/home-layout-renderer.tsx)
- Section wrappers and CSS selectors: [`app/components/configurable-section.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/configurable-section.tsx), [`app/globals.css`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/globals.css)

## Use
- Read [`GUIDELINE.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/style-configuration/GUIDELINE.md) before changing style selection behavior.
- Use this doc for config architecture decisions, not visual composition decisions.
