"use client";

import { useEffect, useMemo, useState } from "react";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ChevronDown, Copy, Eye, EyeOff, GripVertical, RotateCcw, X } from "lucide-react";
import {
  DEFAULT_SECTION_BACKGROUND_STYLE_OPTIONS,
  HOME_HERO_DIVIDER_STYLE_OPTIONS,
  HOME_LAYOUT_COLOR_TOKEN_OPTIONS,
  HOME_LAYOUT_PATTERN_OPTIONS,
  getSectionDefinitionsForPage,
  type StyleSectionBackgroundStyle,
} from "./config";
import { useHomeLayout } from "./context";
import { stringifySiteStylePreset } from "./preset";

const panelClassName = "border border-[rgba(36,68,62,0.12)] bg-white p-4 lg:p-5";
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
  | "privacyPolicy"
  | "contact"
  | "mediaAppearances"
  | "articles";

const PANEL_TAB_OPTIONS: Array<{ key: PanelTabKey; label: string }> = [
  { key: "appearance", label: "Aparencia" },
  { key: "layout", label: "Layout" },
  { key: "home", label: "Home" },
  { key: "services", label: "Servicos" },
  { key: "about", label: "Sobre" },
  { key: "privacyPolicy", label: "Privacidade" },
  { key: "contact", label: "Contato" },
  { key: "mediaAppearances", label: "Imprensa" },
  { key: "articles", label: "Artigos" },
];

type ManagedSection = {
  backgroundStyle: StyleSectionBackgroundStyle;
  enableFixedHeightTruncation?: boolean;
  enabled: boolean;
  key: string;
  order: number;
  showDivider: boolean;
  variant: string;
};

type SectionDefinition = {
  configKey: string;
  key: string;
  label: string;
  variants: Array<{
    label: string;
    value: string;
  }>;
  backgroundStyles?: Array<{
    label: string;
    value: StyleSectionBackgroundStyle;
  }>;
  divider?: {
    visibleByDefault: boolean;
  };
};

function SortableSectionCard({
  definition,
  index,
  section,
  setSectionBackgroundStyle,
  setSectionDividerVisibility,
  setSectionFixedHeightTruncation,
  setSectionEnabled,
  setSectionVariant,
}: Readonly<{
  definition: SectionDefinition;
  index: number;
  section: ManagedSection;
  setSectionBackgroundStyle: (key: string, backgroundStyle: StyleSectionBackgroundStyle) => void;
  setSectionDividerVisibility: (key: string, showDivider: boolean) => void;
  setSectionFixedHeightTruncation: (key: string, enabled: boolean) => void;
  setSectionEnabled: (key: string, enabled: boolean) => void;
  setSectionVariant: (key: string, variant: string) => void;
}>) {
  const {
    attributes,
    isDragging,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: section.key });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <article
      ref={setNodeRef}
      style={style}
      className={`${panelClassName} ${
        isDragging
          ? "border-[rgba(160,128,93,0.28)] shadow-[0_18px_36px_rgba(160,128,93,0.18)]"
          : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <button
            type="button"
            aria-label={`Reordenar secao ${definition.label}`}
            className="mt-0.5 flex shrink-0 cursor-grab touch-none flex-col items-center gap-1 border border-[rgba(160,128,93,0.16)] bg-[rgba(160,128,93,0.06)] px-2 py-2 text-[var(--color-elegance)] active:cursor-grabbing"
            {...attributes}
            {...listeners}
          >
            <GripVertical className="h-4 w-4" strokeWidth={1.8} />
            <GripVertical className="h-4 w-4 -mt-2" strokeWidth={1.8} />
          </button>

          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-humanity)]">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-2 text-[18px] leading-[1.05] tracking-[-0.03em] text-[var(--color-trust)]">
              {definition.label}
            </h3>
            {isDragging ? (
              <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-[var(--color-elegance)]">
                Arrastando para reordenar
              </p>
            ) : null}
          </div>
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
          setSectionBackgroundStyle(section.key, event.target.value as StyleSectionBackgroundStyle)
        }
        className={selectClassName}
      >
        {(definition.backgroundStyles ?? DEFAULT_SECTION_BACKGROUND_STYLE_OPTIONS).map(
          (backgroundStyleOption) => (
            <option key={backgroundStyleOption.value} value={backgroundStyleOption.value}>
              {backgroundStyleOption.label}
            </option>
          ),
        )}
      </select>

      {definition.divider ? (
        <label className="mt-4 flex items-center gap-2 text-[12px] font-medium text-[var(--color-trust)]">
          <input
            type="checkbox"
            checked={section.showDivider}
            onChange={(event) => setSectionDividerVisibility(section.key, event.target.checked)}
          />
          Mostrar divider abaixo
        </label>
      ) : null}

      {section.key === "testimonials" ? (
        <label className="mt-4 flex items-center gap-2 text-[12px] font-medium text-[var(--color-trust)]">
          <input
            type="checkbox"
            checked={Boolean(section.enableFixedHeightTruncation)}
            onChange={(event) =>
              setSectionFixedHeightTruncation(section.key, event.target.checked)
            }
          />
          Altura fixa com truncamento
        </label>
      ) : null}
    </article>
  );
}

function SectionsConfigPanel({
  managedSections,
  reorderSections,
  sectionDefinitions,
  setSectionBackgroundStyle,
  setSectionDividerVisibility,
  setSectionFixedHeightTruncation,
  setSectionEnabled,
  setSectionVariant,
}: Readonly<{
  managedSections: ManagedSection[];
  reorderSections: (activeKey: string, overKey: string) => void;
  sectionDefinitions: SectionDefinition[];
  setSectionBackgroundStyle: (key: string, backgroundStyle: StyleSectionBackgroundStyle) => void;
  setSectionDividerVisibility: (key: string, showDivider: boolean) => void;
  setSectionFixedHeightTruncation: (key: string, enabled: boolean) => void;
  setSectionEnabled: (key: string, enabled: boolean) => void;
  setSectionVariant: (key: string, variant: string) => void;
}>) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 6,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );
  const sectionIds = useMemo(() => managedSections.map((section) => section.key), [managedSections]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    reorderSections(String(active.id), String(over.id));
  };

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

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={sectionIds} strategy={verticalListSortingStrategy}>
            <div className="grid gap-4">
              {managedSections.map((section, index) => {
                const definition = sectionDefinitions.find(
                  (sectionDefinition) => sectionDefinition.key === section.key,
                );

                if (!definition) {
                  return null;
                }

                return (
                  <SortableSectionCard
                    key={section.key}
                    definition={definition}
                    index={index}
                    section={section}
                    setSectionBackgroundStyle={setSectionBackgroundStyle}
                    setSectionDividerVisibility={setSectionDividerVisibility}
                    setSectionFixedHeightTruncation={setSectionFixedHeightTruncation}
                    setSectionEnabled={setSectionEnabled}
                    setSectionVariant={setSectionVariant}
                  />
                );
              })}
            </div>
          </SortableContext>
        </DndContext>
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
    setSectionFixedHeightTruncation,
    reorderSections,
    importPresetFromJson,
    resetToDefaultPreset,
  } = useHomeLayout();
  const sectionDefinitions = getSectionDefinitionsForPage(editingPageKey);
  const [isOpen, setIsOpen] = useState(false);
  const [isOverlayVisible, setIsOverlayVisible] = useState(true);
  const [selectedTab, setSelectedTab] = useState<PanelTabKey>("home");
  const [activeModal, setActiveModal] = useState<"export" | "import" | null>(null);
  const [exportFormat, setExportFormat] = useState<ExportFormat>("json");
  const [importValue, setImportValue] = useState("");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [feedbackTone, setFeedbackTone] = useState<"success" | "error" | "muted">("muted");

  const sortedSections = [...editingPagePreset.sections].sort((left, right) => left.order - right.order);
  const homePagePreset = editingPagePreset.page === "home" ? editingPagePreset : null;
  const heroSection = homePagePreset ? sortedSections.find((section) => section.key === "hero") : undefined;
  const managedSections = homePagePreset ? sortedSections.filter((section) => section.key !== "hero") : sortedSections;
  const heroDefinition = homePagePreset
    ? sectionDefinitions.find((sectionDefinition) => sectionDefinition.key === "hero")
    : undefined;
  const exportValue = stringifySiteStylePreset(preset);
  const selectedTabLabel =
    PANEL_TAB_OPTIONS.find((tabOption) => tabOption.key === selectedTab)?.label ?? "Pagina";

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

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <div className="z-[60]">
      {isOpen ? (
        <div className="fixed inset-0 z-[60]">
          {isOverlayVisible ? (
            <button
              type="button"
              aria-label="Fechar configuracoes"
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-[rgba(17,27,24,0.38)] backdrop-blur-[3px] motion-safe:animate-[home-layout-overlay-in_220ms_ease-out_both] motion-reduce:animate-none"
            />
          ) : null}

          <aside className="absolute right-0 top-0 flex h-dvh w-full max-w-[450px] flex-col border-l border-[rgba(36,68,62,0.12)] bg-[#fbfaf7] shadow-[-24px_0_70px_rgba(15,23,42,0.18)] motion-safe:animate-[home-layout-drawer-in_320ms_cubic-bezier(0.22,1,0.36,1)_both] motion-reduce:animate-none">
            <div className="border-b border-[rgba(36,68,62,0.12)] px-5 py-5 lg:px-8">
              <div className="flex items-start justify-between gap-4">
                <div className="max-w-[300px]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-humanity)]">
                    Site layout
                  </p>
                  <h2 className="mt-2 text-[23px] font-semibold leading-[1] tracking-[-0.04em] text-[var(--color-trust)] lg:text-[27px]">
                    Preset do site
                  </h2>
                  <p className="mt-2 text-[12px] leading-[1.6] text-[rgba(36,68,62,0.7)]">
                    Configuracoes globais e por pagina.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsOverlayVisible((currentValue) => !currentValue)}
                    aria-label={isOverlayVisible ? "Ocultar overlay" : "Mostrar overlay"}
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[rgba(36,68,62,0.12)] bg-white text-[var(--color-trust)]"
                  >
                    {isOverlayVisible ? (
                      <Eye className="h-3.5 w-3.5" strokeWidth={1.9} />
                    ) : (
                      <EyeOff className="h-3.5 w-3.5" strokeWidth={1.9} />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Fechar painel"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[rgba(36,68,62,0.12)] bg-white text-[var(--color-trust)]"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={1.9} />
                  </button>
                </div>
              </div>

              <div className="mt-4">
                <details className="group relative w-fit">
                  <summary className="inline-flex list-none cursor-pointer items-center gap-2 border border-[rgba(36,68,62,0.12)] bg-white px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--color-trust)] [&::-webkit-details-marker]:hidden">
                    Acoes
                    <ChevronDown
                      className="h-3 w-3 text-[var(--color-elegance)] transition-transform group-open:rotate-180"
                      strokeWidth={1.9}
                    />
                  </summary>

                  <div className="absolute left-0 z-10 mt-2 min-w-[210px] border border-[rgba(36,68,62,0.12)] bg-white p-1 shadow-[0_10px_26px_rgba(15,23,42,0.12)]">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="flex w-full cursor-pointer items-center gap-2 px-2 py-2 text-left text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--color-trust)] hover:bg-[rgba(36,68,62,0.05)]"
                    >
                      <RotateCcw className="h-3 w-3" strokeWidth={1.9} />
                      Default
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveModal("export")}
                      className="flex w-full cursor-pointer items-center gap-2 px-2 py-2 text-left text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--color-trust)] hover:bg-[rgba(36,68,62,0.05)]"
                    >
                      <Copy className="h-3 w-3" strokeWidth={1.9} />
                      Exportar JSON
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveModal("import")}
                      className="flex w-full cursor-pointer items-center gap-2 px-2 py-2 text-left text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--color-trust)] hover:bg-[rgba(36,68,62,0.05)]"
                    >
                      Importar JSON
                    </button>
                  </div>
                </details>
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
              <div className="mb-6">
                <label className={labelClassName}>Menu</label>
                <select
                  value={selectedTab}
                  onChange={(event) => {
                    const nextTab = event.target.value as PanelTabKey;
                    setSelectedTab(nextTab);

                    if (
                      nextTab === "home" ||
                      nextTab === "services" ||
                      nextTab === "about" ||
                      nextTab === "privacyPolicy"
                    ) {
                      setEditingPageKey(nextTab);
                    }
                  }}
                  className={selectClassName}
                >
                  {PANEL_TAB_OPTIONS.map((tabOption) => (
                    <option key={tabOption.key} value={tabOption.key}>
                      {tabOption.label}
                    </option>
                  ))}
                </select>
              </div>

              {selectedTab === "appearance" ? (
                <div className="grid gap-6">
                  <section className={panelClassName}>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-humanity)]">
                        Color Palette
                      </span>
                    </div>

                    <div className="mt-4 grid gap-2">
                      {HOME_LAYOUT_COLOR_TOKEN_OPTIONS.map((colorOption) => {
                        const currentHex =
                          preset.global.colorPalette[colorOption.value] ?? colorOption.defaultHex;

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
                            data-pattern-parallax={preset.global.parallaxEnabled ? "true" : "false"}
                            className="pattern-surface h-full w-full bg-[#f7f1e8]"
                          />
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
              ) : selectedTab === "layout" ? (
                <div className="grid gap-6">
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
                        setHeaderVector(event.target.value as typeof preset.global.header.vector)
                      }
                      className={selectClassName}
                    >
                      <option value="logo_letras_branco_coruja_dourada.svg">
                        logo_letras_branco_coruja_dourada.svg
                      </option>
                      <option value="logo_letras_brancas_coruja_dourado_fosco.svg">
                        logo_letras_brancas_coruja_dourado_fosco.svg
                      </option>
                      <option value="logo_letras_f7f4ef_coruja_dourada.svg">
                        logo_letras_f7f4ef_coruja_dourada.svg
                      </option>
                      <option value="logo_letras_bege_dourado_fosco_coruja_dourado_fosco.svg">
                        logo_letras_bege_dourado_fosco_coruja_dourado_fosco.svg
                      </option>
                      <option value="logo.svg">logo.svg</option>
                      <option value="logo_letras_custom_coruja_custom.svg">logo_letras_custom_coruja_custom.svg</option>
                    </select>
                  </ControlPanelSection>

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
              ) : selectedTab === "home" ? (
                <div className="grid gap-6">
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
                          <option key={dividerStyleOption.value} value={dividerStyleOption.value}>
                            {dividerStyleOption.label}
                          </option>
                        ))}
                      </select>
                    </ControlPanelSection>
                  ) : null}

                  <SectionsConfigPanel
                    managedSections={managedSections}
                    reorderSections={(activeKey, overKey) =>
                      reorderSections(activeKey as never, overKey as never)
                    }
                    sectionDefinitions={sectionDefinitions}
                    setSectionBackgroundStyle={(key, backgroundStyle) =>
                      setSectionBackgroundStyle(key as never, backgroundStyle)
                    }
                    setSectionDividerVisibility={(key, showDivider) =>
                      setSectionDividerVisibility(key as never, showDivider)
                    }
                    setSectionFixedHeightTruncation={(key, enabled) =>
                      setSectionFixedHeightTruncation(key as never, enabled)
                    }
                    setSectionEnabled={(key, enabled) => setSectionEnabled(key as never, enabled)}
                    setSectionVariant={(key, variant) =>
                      setSectionVariant(key as never, variant as never)
                    }
                  />
                </div>
              ) : selectedTab === "services" ||
                selectedTab === "about" ||
                selectedTab === "privacyPolicy" ? (
                <div className="grid gap-6">
                  <SectionsConfigPanel
                    managedSections={sortedSections}
                    reorderSections={(activeKey, overKey) =>
                      reorderSections(activeKey as never, overKey as never)
                    }
                    sectionDefinitions={sectionDefinitions}
                    setSectionBackgroundStyle={(key, backgroundStyle) =>
                      setSectionBackgroundStyle(key as never, backgroundStyle)
                    }
                    setSectionDividerVisibility={(key, showDivider) =>
                      setSectionDividerVisibility(key as never, showDivider)
                    }
                    setSectionFixedHeightTruncation={(key, enabled) =>
                      setSectionFixedHeightTruncation(key as never, enabled)
                    }
                    setSectionEnabled={(key, enabled) => setSectionEnabled(key as never, enabled)}
                    setSectionVariant={(key, variant) =>
                      setSectionVariant(key as never, variant as never)
                    }
                  />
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
          </aside>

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
