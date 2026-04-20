import type { ComponentPropsWithoutRef } from "react";
import type { StyleSectionLayoutConfig } from "@/app/home-layout/config";

type ConfigurableSectionProps = ComponentPropsWithoutRef<"section"> & {
  configSection: string;
  configLabel: string;
  defaultBackgroundStyle: StyleSectionLayoutConfig["backgroundStyle"];
  backgroundStyle?: StyleSectionLayoutConfig["backgroundStyle"];
};

export default function ConfigurableSection({
  configSection,
  configLabel,
  defaultBackgroundStyle,
  backgroundStyle = defaultBackgroundStyle,
  ...props
}: ConfigurableSectionProps) {
  return (
    <section
      data-config-section={configSection}
      data-config-label={configLabel}
      data-default-background-style={defaultBackgroundStyle}
      data-section-background-style={
        backgroundStyle === "none" ? undefined : backgroundStyle
      }
      {...props}
    />
  );
}
