"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, ChevronDown, Copy, RotateCcw, X } from "lucide-react";
import {
  HOME_HERO_DIVIDER_STYLE_OPTIONS,
  HOME_LAYOUT_COLOR_TOKEN_OPTIONS,
  HOME_LAYOUT_PATTERN_OPTIONS,
  getSectionDefinitionsForPage,
} from "./config";
import { useHomeLayout } from "./context";
import { stringifySiteStylePreset } from "./preset";

const panelClassName =
  "border border-[rgba(36,68,62,0.12)] bg-white p-4 lg:p-5";
const labelClassName =
  "block text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-humanity)]";
const selectClassName =
  "mt-2 h-11 w-full cursor-pointer border border-[rgba(36,68,62,0.12)] bg-white px-3 text-[14px] text-[var(--color-trust)] outline-none";

const EXPORT_FORMAT_OPTIONS = [
  {
    value: "json",
    label: "JSON",
    description: "Estrutura completa do preset do site para copiar e reutilizar em outro preview.",
  },
] as const;

type ExportFormat = (typeof EXPORT_FORMAT_OPTIONS)[number]["value"];
type PanelTabKey =
  | "appearance"
  | "layout"
  | "home"
  | "services"
  | "about"
  | "contact"
  | "mediaAppearances"
  | "articles";

function SectionsConfigPanel({
  managedSections,
  sectionDefinitions,
  moveSection,
  setSectionBackgroundStyle,
  setSectionDividerVisibility,
  setSectionEnabled,
  setSectionVariant,
}: Readonly<{
  managedSections: Array<{
    backgroundStyle: "none" | "foco";
    enabled: boolean;
    key: string;
    order: number;
    showDivider: boolean;
    variant: string;
  }>;
  moveSection: (key: string, direction: "up" | "down") => void;
  sectionDefinitions: Array<{
    configKey: string;
    key: string;
    label: string;
    variants: Array<{
      label: string;
      value: string;
    }>;
    divider?: {
      visibleByDefault: boolean;
    };
  }>;
  setSectionBackgroundStyle: (key: string, backgroundStyle: "none" | "foco") => void;
  setSectionDividerVisibility: (key: string, showDivider: boolean) => void;
  setSectionEnabled: (key: string, enabled: boolean) => void;
  setSectionVariant: (key: string, variant: string) => void;
}>) {
  return (
    <ControlPanelSection title="Sections">
      <div className="mt-4">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h3 className="text-[22px] font-semibold tracking-[-0.03em] text-[var(--color-trust)]">
              Ordem e visibilidade
            </h3>
          </div>
        </div>

        <div className="grid gap-4">
          {managedSections.map((section, index) => {
            const definition = sectionDefinitions.find(
              (sectionDefinition) => sectionDefinition.key === section.key,
            );

            if (!definition) {
              return null;
            }

            return (
              <article key={section.key} className={panelClassName}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-humanity)]">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 text-[18px] leading-[1.05] tracking-[-0.03em] text-[var(--color-trust)]">
                      {definition.label}
                    </h3>
                  </div>

                  <label className="flex items-center gap-2 text-[12px] font-medium text-[var(--color-trust)]">
                    <input
                      type="checkbox"
                      checked={section.enabled}
                      onChange={(event) => setSectionEnabled(section.key, event.target.checked)}
                    />
                    Ativa
                  </label>
                </div>

                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => moveSection(section.key, "up")}
                    disabled={index === 0}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 border border-[rgba(36,68,62,0.12)] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-trust)] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.9} />
                    Subir
                  </button>

                  <button
                    type="button"
                    onClick={() => moveSection(section.key, "down")}
                    disabled={index === managedSections.length - 1}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 border border-[rgba(36,68,62,0.12)] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-trust)] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.9} />
                    Descer
                  </button>
                </div>

                <label className={`mt-4 ${labelClassName}`}>Variante</label>
                <select
                  value={section.variant}
                  onChange={(event) => setSectionVariant(section.key, event.target.value)}
                  className={selectClassName}
                >
                  {definition.variants.map((variant) => (
                    <option key={variant.value} value={variant.value}>
                      {variant.label}
                    </option>
                  ))}
                </select>

                <label className={`mt-4 ${labelClassName}`}>Background</label>
                <select
                  value={section.backgroundStyle}
                  onChange={(event) =>
                    setSectionBackgroundStyle(
                      section.key,
                      event.target.value as "none" | "foco",
                    )
                  }
                  className={selectClassName}
                >
                  <option value="none">Sem</option>
                  <option value="foco">Foco</option>
                </select>

                {definition.divider ? (
                  <label className="mt-4 flex items-center gap-2 text-[12px] font-medium text-[var(--color-trust)]">
                    <input
                      type="checkbox"
                      checked={section.showDivider}
                      onChange={(event) =>
                        setSectionDividerVisibility(section.key, event.target.checked)
                      }
                    />
                    Mostrar divider abaixo
                  </label>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </ControlPanelSection>
  );
}

function ControlPanelSection({
  children,
  defaultOpen = false,
  title,
}: Readonly<{
  children: React.ReactNode;
  defaultOpen?: boolean;
  title: string;
}>) {
  const [isExpanded, setIsExpanded] = useState(defaultOpen);

  return (
    <section className={panelClassName}>
      <button
        type="button"
        onClick={() => setIsExpanded((currentValue) => !currentValue)}
        aria-expanded={isExpanded}
        className="flex w-full cursor-pointer items-center justify-between gap-3 text-left"
      >
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-humanity)]">
          {title}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[var(--color-elegance)] transition-transform ${
            isExpanded ? "rotate-180" : ""
          }`}
          strokeWidth={1.9}
        />
      </button>

      {isExpanded ? children : null}
    </section>
  );
}

function ControlPanelModal({
  children,
  footer,
  onClose,
  title,
}: Readonly<{
  children: React.ReactNode;
  footer: React.ReactNode;
  onClose: () => void;
  title: string;
}>) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(17,27,24,0.45)] p-3 backdrop-blur-[3px] sm:p-4 lg:p-6">
      <div className="w-full max-w-[760px] border border-[rgba(36,68,62,0.12)] bg-[#fbfaf7] shadow-[0_24px_70px_rgba(15,23,42,0.18)]">
        <div className="border-b border-[rgba(36,68,62,0.12)] px-5 py-5 lg:px-8">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-[24px] font-semibold leading-[1] tracking-[-0.04em] text-[var(--color-trust)] lg:text-[30px]">
              {title}
            </h3>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar modal"
              className="inline-flex cursor-pointer items-center justify-center border border-[rgba(36,68,62,0.12)] bg-white p-3 text-[var(--color-trust)]"
            >
              <X className="h-4 w-4" strokeWidth={1.9} />
            </button>
          </div>
        </div>

        <div className="max-h-[calc(100vh-120px)] overflow-y-auto px-5 py-5 lg:px-8 lg:py-8">
          {children}
        </div>

        <div className="border-t border-[rgba(36,68,62,0.12)] px-5 py-5 lg:px-8">
          {footer}
        </div>
      </div>
    </div>
  );
}

export default function HomeLayoutControl() {
  const {
    preset,
    editingPagePreset,
    editingPageKey,
    setEditingPageKey,
    setPattern,
    setParallaxEnabled,
    setColorPaletteValue,
    setHeroBackgroundStyle,
    setHeroBackgroundToken,
    setHeroDividerStyle,
    setHeaderType,
    setHeaderVector,
    setBottomBackgroundStyle,
    setSectionBackgroundStyle,
    setSectionEnabled,
    setSectionVariant,
    setSectionDividerVisibility,
    moveSection,
    importPresetFromJson,
    resetToDefaultPreset,
  } = useHomeLayout();
  const sectionDefinitions = getSectionDefinitionsForPage(editingPageKey);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState<PanelTabKey>("home");
  const [activeModal, setActiveModal] = useState<"export" | "import" | null>(null);
  const [exportFormat, setExportFormat] = useState<ExportFormat>("json");
  const [importValue, setImportValue] = useState("");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [feedbackTone, setFeedbackTone] = useState<"success" | "error" | "muted">(
    "muted",
  );

  const sortedSections = [...editingPagePreset.sections].sort(
    (left, right) => left.order - right.order,
  );
  const homePagePreset = editingPagePreset.page === "home" ? editingPagePreset : null;
  const heroSection =
    homePagePreset
      ? sortedSections.find((section) => section.key === "hero")
      : undefined;
  const managedSections =
    homePagePreset
      ? sortedSections.filter((section) => section.key !== "hero")
      : sortedSections;
  const heroDefinition =
    homePagePreset
      ? sectionDefinitions.find((sectionDefinition) => sectionDefinition.key === "hero")
      : undefined;
  const exportValue = stringifySiteStylePreset(preset);
  const selectedTabLabel =
    {
      appearance: "Aparencia",
      layout: "Layout",
      home: "Home",
      services: "Servicos",
      about: "Sobre",
      contact: "Contato",
      mediaAppearances: "Imprensa",
      articles: "Artigos",
    }[selectedTab] ?? "Pagina";

  const handleImport = () => {
    const result = importPresetFromJson(importValue);

    if (!result.success) {
      setFeedbackTone("error");
      setFeedbackMessage(result.error);
      return;
    }

    setFeedbackTone("success");
    setFeedbackMessage("Preset importado com sucesso.");
  };

  const handleReset = () => {
    resetToDefaultPreset();
    setFeedbackTone("success");
    setFeedbackMessage("Preset restaurado para o default versionado.");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(exportValue);
      setFeedbackTone("success");
      setFeedbackMessage("Preset atual copiado para a area de transferencia.");
    } catch {
      setFeedbackTone("error");
      setFeedbackMessage("Nao foi possivel copiar automaticamente o preset.");
    }
  };

  useEffect(() => {
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key !== "F1") {
        return;
      }

      const target = event.target;
      const isEditableTarget =
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if (isEditableTarget) {
        return;
      }

      event.preventDefault();
      if (activeModal || isOpen) {
        setActiveModal(null);
        setIsOpen(false);
        return;
      }

      setIsOpen(true);
    };

    window.addEventListener("keydown", handleKeydown);

    return () => {
      window.removeEventListener("keydown", handleKeydown);
    };
  }, [activeModal, isOpen]);

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <button
        type="button"
        onClick={() => setIsOpen((currentValue) => !currentValue)}
        className="cursor-pointer border border-[rgba(36,68,62,0.12)] bg-[var(--color-trust)] px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#f7f4ef] shadow-[0_18px_40px_rgba(15,23,42,0.18)]"
      >
        {isOpen ? "Fechar layout" : "Abrir layout"}
      </button>

      {isOpen ? (
        <div className="fixed inset-0 z-[60] bg-[rgba(17,27,24,0.38)] backdrop-blur-[3px]">
          <div className="h-full overflow-y-auto">
            <div className="flex h-screen w-screen flex-col">
              <div className="flex min-h-full flex-1 flex-col bg-[#fbfaf7] shadow-[0_24px_70px_rgba(15,23,42,0.18)]">
                <div className="border-b border-[rgba(36,68,62,0.12)] px-5 py-5 lg:px-8">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-[720px]">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-humanity)]">
                        Site layout
                      </p>
                      <h2 className="mt-2 text-[28px] font-semibold leading-[1] tracking-[-0.04em] text-[var(--color-trust)] lg:text-[38px]">
                        Preset do site
                      </h2>
                      <p className="mt-3 text-[13px] leading-[1.7] text-[rgba(36,68,62,0.7)] lg:text-[14px]">
                        Controle configuracoes globais e por pagina em uma estrutura unica de preview.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex cursor-pointer items-center gap-2 border border-[rgba(36,68,62,0.12)] bg-white px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-trust)]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.9} />
                        Default
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveModal("export")}
                        className="inline-flex cursor-pointer items-center gap-2 border border-[rgba(36,68,62,0.12)] bg-white px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-trust)]"
                      >
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.9} />
                        Exportar JSON
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveModal("import")}
                        className="inline-flex cursor-pointer items-center gap-2 border border-[rgba(36,68,62,0.12)] bg-white px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-trust)]"
                      >
                        Importar JSON
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        className="inline-flex cursor-pointer items-center gap-2 border border-[rgba(36,68,62,0.12)] bg-[var(--color-trust)] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f7f4ef]"
                      >
                        Fechar layout
                      </button>
                    </div>
                  </div>

                  {feedbackMessage ? (
                    <p
                      className={`mt-4 text-[12px] leading-[1.5] ${
                        feedbackTone === "error"
                          ? "text-[#b85c4b]"
                          : feedbackTone === "success"
                            ? "text-[#2f6b53]"
                            : "text-[rgba(36,68,62,0.65)]"
                      }`}
                    >
                      {feedbackMessage}
                    </p>
                  ) : null}
                </div>

                <div className="flex-1 overflow-y-auto px-5 py-5 lg:px-8 lg:py-8">
                  <div className="mb-6 flex flex-wrap gap-2">
                    {[
                      { key: "appearance", label: "Aparencia" },
                      { key: "layout", label: "Layout" },
                      { key: "home", label: "Home" },
                      { key: "services", label: "Servicos" },
                      { key: "about", label: "Sobre" },
                      { key: "contact", label: "Contato" },
                      { key: "mediaAppearances", label: "Imprensa" },
                      { key: "articles", label: "Artigos" },
                    ].map((tab) => {
                      const isActive = selectedTab === tab.key;

                      return (
                        <button
                          key={tab.key}
                          type="button"
                          onClick={() => {
                            setSelectedTab(tab.key as PanelTabKey);

                            if (
                              tab.key === "home" ||
                              tab.key === "services" ||
                              tab.key === "about"
                            ) {
                              setEditingPageKey(tab.key);
                            }
                          }}
                          className={`inline-flex cursor-pointer items-center justify-center border px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] ${
                            isActive
                              ? "border-[rgba(36,68,62,0.12)] bg-[var(--color-trust)] text-[#f7f4ef]"
                              : "border-[rgba(36,68,62,0.12)] bg-white text-[var(--color-trust)]"
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  {selectedTab === "appearance" ? (
                    <div className="grid gap-6 xl:grid-cols-2 xl:items-start">
                      <div className="space-y-6">
                        <section className={panelClassName}>
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-humanity)]">
                              Color Palette
                            </span>
                          </div>

                          <div className="mt-4 grid gap-2">
                            {HOME_LAYOUT_COLOR_TOKEN_OPTIONS.map((colorOption) => {
                              const currentHex =
                                preset.global.colorPalette[colorOption.value] ??
                                colorOption.defaultHex;

                              return (
                                <label
                                  key={colorOption.value}
                                  className="flex items-center gap-3 border border-[rgba(36,68,62,0.12)] bg-[#fcfbf8] px-3 py-3"
                                >
                                  <input
                                    type="color"
                                    value={currentHex}
                                    onChange={(event) =>
                                      setColorPaletteValue(colorOption.value, event.target.value)
                                    }
                                    className="h-8 w-8 shrink-0 cursor-pointer border border-[rgba(36,68,62,0.14)] bg-transparent p-0"
                                    aria-label={`Selecionar cor para ${colorOption.label}`}
                                  />
                                  <span className="min-w-0 flex-1">
                                    <span className="block text-[13px] font-medium text-[var(--color-trust)]">
                                      {colorOption.label}
                                    </span>
                                    <span className="block text-[11px] uppercase tracking-[0.14em] text-[rgba(36,68,62,0.52)]">
                                      {currentHex}
                                    </span>
                                  </span>
                                </label>
                              );
                            })}
                          </div>
                        </section>
                      </div>

                      <div className="space-y-6">
                        <section className={panelClassName}>
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-humanity)]">
                              Pattern
                            </span>
                          </div>

                          <div className="mt-4 space-y-4">
                            <div>
                              <label className={labelClassName}>Visualizacao</label>
                              <select
                                value={preset.global.pattern}
                                onChange={(event) =>
                                  setPattern(event.target.value as typeof preset.global.pattern)
                                }
                                className={selectClassName}
                              >
                                {HOME_LAYOUT_PATTERN_OPTIONS.map((patternOption) => (
                                  <option key={patternOption.value} value={patternOption.value}>
                                    {patternOption.label}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <label className="flex h-11 items-center gap-2 border border-[rgba(36,68,62,0.12)] px-3 text-[12px] font-medium text-[var(--color-trust)]">
                              <input
                                type="checkbox"
                                checked={preset.global.parallaxEnabled}
                                onChange={(event) => setParallaxEnabled(event.target.checked)}
                              />
                              Ativar parallax
                            </label>

                            <div>
                              <span className={labelClassName}>Preview</span>
                              <div className="mt-2 h-[200px] w-full overflow-hidden border border-[rgba(36,68,62,0.12)]">
                                <div
                                  data-pattern-preview={preset.global.pattern}
                                  data-pattern-parallax={
                                    preset.global.parallaxEnabled ? "true" : "false"
                                  }
                                  className="pattern-surface h-full w-full bg-[#f7f1e8]"
                                />
                              </div>
                            </div>
                          </div>
                        </section>
                      </div>
                    </div>
                  ) : selectedTab === "layout" ? (
                    <div className="grid gap-6 xl:grid-cols-2 xl:items-start">
                      <div className="space-y-6">
                        <ControlPanelSection title="Header">
                          <label className={`mt-4 ${labelClassName}`}>Tipo</label>
                          <select
                            value={preset.global.header.type}
                            onChange={(event) =>
                              setHeaderType(event.target.value as typeof preset.global.header.type)
                            }
                            className={selectClassName}
                          >
                            <option value="normal">Normal</option>
                            <option value="sticky">Sticky</option>
                          </select>

                          <label className={`mt-4 ${labelClassName}`}>Vetor</label>
                          <select
                            value={preset.global.header.vector}
                            onChange={(event) =>
                              setHeaderVector(
                                event.target.value as typeof preset.global.header.vector,
                              )
                            }
                            className={selectClassName}
                          >
                            <option value="logo_branco_coruja_dourada.svg">
                              logo_branco_coruja_dourada.svg
                            </option>
                            <option value="logo.svg">logo.svg</option>
                            <option value="logo_custom.svg">logo_custom.svg</option>
                          </select>
                        </ControlPanelSection>
                      </div>

                      <div className="space-y-6">
                        <ControlPanelSection title="Footer">
                          <label className={`mt-4 ${labelClassName}`}>Background</label>
                          <select
                            value={preset.global.bottom.backgroundStyle}
                            onChange={(event) =>
                              setBottomBackgroundStyle(
                                event.target.value as typeof preset.global.bottom.backgroundStyle,
                              )
                            }
                            className={selectClassName}
                          >
                            <option value="none">Sem</option>
                            <option value="foco">Foco</option>
                            <option value="fill">Fill</option>
                          </select>
                        </ControlPanelSection>
                      </div>
                    </div>
                  ) : selectedTab === "home" ? (
                    <div className={panelClassName}>
                      <div className="grid gap-6 xl:grid-cols-3 xl:items-start">
                        <div className="space-y-6 xl:col-span-1" />

                        <div className="space-y-6">
                          {homePagePreset && heroSection && heroDefinition ? (
                            <ControlPanelSection title="Hero">
                              <label className={`mt-4 ${labelClassName}`}>Style</label>
                              <select
                                value={heroSection.variant}
                                onChange={(event) =>
                                  setSectionVariant(
                                    heroSection.key,
                                    event.target.value as typeof heroSection.variant,
                                  )
                                }
                                className={selectClassName}
                              >
                                {heroDefinition.variants.map((variant) => (
                                  <option key={variant.value} value={variant.value}>
                                    {variant.label}
                                  </option>
                                ))}
                              </select>

                              <label className={`mt-4 ${labelClassName}`}>Background</label>
                              <select
                                value={homePagePreset.hero.backgroundStyle}
                                onChange={(event) =>
                                  setHeroBackgroundStyle(
                                    event.target.value as typeof homePagePreset.hero.backgroundStyle,
                                  )
                                }
                                className={selectClassName}
                              >
                                <option value="none">Sem</option>
                                <option value="foco">Foco</option>
                                <option value="fill">Fill</option>
                              </select>

                              <label className={`mt-4 ${labelClassName}`}>Background color</label>
                              <select
                                value={homePagePreset.hero.backgroundToken}
                                onChange={(event) =>
                                  setHeroBackgroundToken(
                                    event.target.value as typeof homePagePreset.hero.backgroundToken,
                                  )
                                }
                                className={selectClassName}
                              >
                                {HOME_LAYOUT_COLOR_TOKEN_OPTIONS.map((colorOption) => (
                                  <option key={colorOption.value} value={colorOption.value}>
                                    {colorOption.label}
                                  </option>
                                ))}
                              </select>

                              <label className={`mt-4 ${labelClassName}`}>Divider</label>
                              <select
                                value={homePagePreset.hero.dividerStyle}
                                onChange={(event) =>
                                  setHeroDividerStyle(
                                    event.target.value as typeof homePagePreset.hero.dividerStyle,
                                  )
                                }
                                className={selectClassName}
                              >
                                {HOME_HERO_DIVIDER_STYLE_OPTIONS.map((dividerStyleOption) => (
                                  <option
                                    key={dividerStyleOption.value}
                                    value={dividerStyleOption.value}
                                  >
                                    {dividerStyleOption.label}
                                  </option>
                                ))}
                              </select>
                            </ControlPanelSection>
                          ) : null}
                        </div>

                        <div className="space-y-6">
                          <SectionsConfigPanel
                            managedSections={managedSections}
                            sectionDefinitions={sectionDefinitions}
                            moveSection={(key, direction) => moveSection(key as never, direction)}
                            setSectionBackgroundStyle={(key, backgroundStyle) =>
                              setSectionBackgroundStyle(key as never, backgroundStyle)
                            }
                            setSectionDividerVisibility={(key, showDivider) =>
                              setSectionDividerVisibility(key as never, showDivider)
                            }
                            setSectionEnabled={(key, enabled) =>
                              setSectionEnabled(key as never, enabled)
                            }
                            setSectionVariant={(key, variant) =>
                              setSectionVariant(key as never, variant as never)
                            }
                          />
                        </div>
                      </div>
                    </div>
                  ) : selectedTab === "services" || selectedTab === "about" ? (
                    <div className={panelClassName}>
                      <div className="grid gap-6 xl:grid-cols-3 xl:items-start">
                        <div className="space-y-6 xl:col-span-1" />
                        <div className="space-y-6 xl:col-span-2">
                          <SectionsConfigPanel
                            managedSections={sortedSections}
                            sectionDefinitions={sectionDefinitions}
                            moveSection={(key, direction) => moveSection(key as never, direction)}
                            setSectionBackgroundStyle={(key, backgroundStyle) =>
                              setSectionBackgroundStyle(key as never, backgroundStyle)
                            }
                            setSectionDividerVisibility={(key, showDivider) =>
                              setSectionDividerVisibility(key as never, showDivider)
                            }
                            setSectionEnabled={(key, enabled) =>
                              setSectionEnabled(key as never, enabled)
                            }
                            setSectionVariant={(key, variant) =>
                              setSectionVariant(key as never, variant as never)
                            }
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className={panelClassName}>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-humanity)]">
                        {selectedTabLabel}
                      </p>
                      <h3 className="mt-3 text-[22px] font-semibold tracking-[-0.03em] text-[var(--color-trust)]">
                        Sem configuracoes por enquanto
                      </h3>
                      <p className="mt-3 max-w-[640px] text-[14px] leading-[1.7] text-[rgba(36,68,62,0.68)]">
                        A aba {selectedTabLabel} fica reservada para a proxima etapa.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {activeModal === "export" ? (
            <ControlPanelModal
              title="Exportar Configuracoes"
              onClose={() => setActiveModal(null)}
              footer={
                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 border border-[rgba(36,68,62,0.12)] bg-white px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[rgba(36,68,62,0.72)]"
                  >
                    Fechar
                  </button>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 border border-[rgba(36,68,62,0.12)] bg-[var(--color-trust)] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f7f4ef]"
                  >
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.9} />
                    Copiar
                  </button>
                </div>
              }
            >
              <div>
                <p className={labelClassName}>Formato</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {EXPORT_FORMAT_OPTIONS.map((option) => {
                    const isActive = option.value === exportFormat;

                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setExportFormat(option.value)}
                        aria-pressed={isActive}
                        className={`inline-flex cursor-pointer items-center justify-center border px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] ${
                          isActive
                            ? "border-[rgba(36,68,62,0.12)] bg-[var(--color-trust)] text-[#f7f4ef]"
                            : "border-[rgba(36,68,62,0.12)] bg-white text-[var(--color-trust)]"
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 text-[12px] leading-[1.6] text-[rgba(36,68,62,0.65)]">
                  {
                    EXPORT_FORMAT_OPTIONS.find((option) => option.value === exportFormat)
                      ?.description
                  }
                </p>
              </div>

              <p className="text-[12px] leading-[1.6] text-[rgba(36,68,62,0.65)]">
                Copie as configuracoes atuais do site para salvar ou reutilizar em outro preview.
              </p>

              <textarea
                value={exportValue}
                readOnly
                className="mt-4 min-h-[360px] w-full border border-[rgba(36,68,62,0.12)] bg-[#f6f3ed] p-3 font-mono text-[12px] leading-[1.6] text-[var(--color-trust)] outline-none"
              />
            </ControlPanelModal>
          ) : null}

          {activeModal === "import" ? (
            <ControlPanelModal
              title="Importar JSON"
              onClose={() => setActiveModal(null)}
              footer={
                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 border border-[rgba(36,68,62,0.12)] bg-white px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[rgba(36,68,62,0.72)]"
                  >
                    Fechar
                  </button>
                  <button
                    type="button"
                    onClick={handleImport}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 border border-[rgba(36,68,62,0.12)] bg-[var(--color-trust)] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f7f4ef]"
                  >
                    Importar preset
                  </button>
                </div>
              }
            >
              <p className="text-[12px] leading-[1.6] text-[rgba(36,68,62,0.65)]">
                Cole um preset valido para sobrescrever o draft atual do site.
              </p>

              <textarea
                value={importValue}
                onChange={(event) => setImportValue(event.target.value)}
                placeholder="Cole aqui um preset JSON do site"
                className="mt-4 min-h-[360px] w-full border border-[rgba(36,68,62,0.12)] bg-white p-3 font-mono text-[12px] leading-[1.6] text-[var(--color-trust)] outline-none placeholder:text-[rgba(36,68,62,0.36)]"
              />
            </ControlPanelModal>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
