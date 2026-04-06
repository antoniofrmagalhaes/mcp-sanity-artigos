"use client";

import { Fragment } from "react";
import SectionDivider from "@/app/components/section-divider";
import { getSectionDefinitionsForPage } from "@/app/home-layout/config";
import { useHomeLayout } from "@/app/home-layout/context";
import ContactSection from "./contact-section";
import {
  ServicesCtaSection,
  ServicesMainSection,
} from "./services-page-content";

const servicesSectionDefinitionByKey = new Map(
  getSectionDefinitionsForPage("services").map((sectionDefinition) => [
    sectionDefinition.key,
    sectionDefinition,
  ]),
);

export default function ServicesPageRenderer() {
  const { preset } = useHomeLayout();
  const activeSections = [...preset.pages.services.sections]
    .sort((left, right) => left.order - right.order)
    .filter((section) => section.enabled);

  return (
    <>
      {activeSections.map((section, index) => {
        const sectionDefinition = servicesSectionDefinitionByKey.get(section.key);
        const hasNextSection = index < activeSections.length - 1;

        if (!sectionDefinition) {
          return null;
        }

        return (
          <Fragment key={section.key}>
            {section.key === "servicesMain" ? (
              <ServicesMainSection backgroundStyle={section.backgroundStyle} />
            ) : null}
            {section.key === "servicesCta" ? (
              <ServicesCtaSection backgroundStyle={section.backgroundStyle} />
            ) : null}
            {section.key === "contact" ? (
              <ContactSection backgroundStyle={section.backgroundStyle} />
            ) : null}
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
