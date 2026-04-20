"use client";

import { Fragment } from "react";
import SectionDivider from "@/app/components/section-divider";
import { HOME_SECTION_DEFINITIONS } from "./config";
import { useHomeLayout } from "./context";
import { homeSectionRegistry } from "./home-section-registry";

const sectionDefinitionByKey = new Map(
  HOME_SECTION_DEFINITIONS.map((sectionDefinition) => [
    sectionDefinition.key,
    sectionDefinition,
  ]),
);

export default function HomeLayoutRenderer() {
  const { activePagePreset, preset } = useHomeLayout();
  if (activePagePreset.page !== "home") {
    return null;
  }

  const activeSections = [...activePagePreset.sections]
    .sort((left, right) => left.order - right.order)
    .filter((section) => section.enabled);

  return (
    <>
      {activeSections.map((section, index) => {
        const registryEntry = homeSectionRegistry[section.key];
        const sectionDefinition = sectionDefinitionByKey.get(section.key);
        const hasNextSection = index < activeSections.length - 1;

        if (!registryEntry || !sectionDefinition) {
          return null;
        }

        return (
          <Fragment key={section.key}>
            {registryEntry.render(section, activePagePreset, preset.global)}
            {sectionDefinition.divider && section.showDivider && hasNextSection ? (
              <SectionDivider
                parentSectionKey={sectionDefinition.configKey}
                visibleByDefault={section.showDivider}
              />
            ) : null}
          </Fragment>
        );
      })}
    </>
  );
}
