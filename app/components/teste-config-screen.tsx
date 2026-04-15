"use client";

import { useEffect, useMemo, useState } from "react";
import {
  DndContext,
  PointerSensor,
  KeyboardSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  ArrowUpDown,
  ChevronDown,
  Copy,
  Eye,
  GripVertical,
  Settings2,
  Upload,
  X,
} from "lucide-react";
import {
  HOME_HERO_DIVIDER_STYLE_OPTIONS,
  HOME_LAYOUT_COLOR_TOKEN_OPTIONS,
  HOME_LAYOUT_PATTERN_OPTIONS,
  type HomeLayoutColorToken,
  type HomeLayoutPattern,
  getPageDefinition,
  getSectionDefinitionsForPage,
  type StyleSectionConfigDefinition,
} from "@/app/home-layout/config";
import { useHomeLayout } from "@/app/home-layout/context";

type DrawerTabKey = "global" | "layout" | "page";

export default function TesteConfigScreen() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState<DrawerTabKey>("page");
  const [selectedPattern, setSelectedPattern] = useState<HomeLayoutPattern>(
    HOME_LAYOUT_PATTERN_OPTIONS[0]?.value ?? "none",
  );
  const [isParallaxEnabled, setIsParallaxEnabled] = useState(false);
  const [globalPalette, setGlobalPalette] = useState<Record<HomeLayoutColorToken, string>>({
    trust: "#24443e",
    lightness: "#365650",
    elegance: "#a0805d",
    humanity: "#cbaa8b",
    transparency: "#f7f4ef",
    background: "#f7f1e8",
    cardWarm: "#e8dccb",
  });
  const { activePageKey } = useHomeLayout();
  const activePageDefinition = getPageDefinition(activePageKey);
  const [sectionsByPage, setSectionsByPage] = useState(() => ({
    home: getSectionDefinitionsForPage("home"),
    services: getSectionDefinitionsForPage("services"),
    about: getSectionDefinitionsForPage("about"),
    mediaAppearances: getSectionDefinitionsForPage("mediaAppearances"),
    articles: getSectionDefinitionsForPage("articles"),
    contact: getSectionDefinitionsForPage("contact"),
    booking: getSectionDefinitionsForPage("booking"),
    privacyPolicy: getSectionDefinitionsForPage("privacyPolicy"),
  }));
  const selectedSections = sectionsByPage[activePageKey];
  const visibleSections = selectedSections.length;
  const hiddenSections = 0;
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
  const sectionIds = useMemo(() => selectedSections.map((section) => section.key), [selectedSections]);

  useEffect(() => {
    if (!isDrawerOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsDrawerOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawerOpen]);

  const handleSectionDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    setSectionsByPage((currentSectionsByPage) => {
      const currentSections = currentSectionsByPage[activePageKey];
      const oldIndex = currentSections.findIndex((section) => section.key === active.id);
      const newIndex = currentSections.findIndex((section) => section.key === over.id);

      if (oldIndex < 0 || newIndex < 0) {
        return currentSectionsByPage;
      }

      return {
        ...currentSectionsByPage,
        [activePageKey]: arrayMove(currentSections, oldIndex, newIndex),
      };
    });
  };

  const handleGlobalColorChange = (token: HomeLayoutColorToken, value: string) => {
    setGlobalPalette((currentPalette) => ({
      ...currentPalette,
      [token]: value,
    }));
  };

  return (
    <section className="flex min-h-dvh w-full items-center justify-center">
      <button
        type="button"
        onClick={() => setIsDrawerOpen(true)}
        className="action-base type-action-label cta-primary-gold min-w-[240px] cursor-pointer"
      >
        configuracoes
      </button>

      {isDrawerOpen ? (
        <>
          <button
            type="button"
            aria-label="Fechar configuracoes"
            onClick={() => setIsDrawerOpen(false)}
            className="fixed inset-0 z-40 bg-[rgba(17,27,24,0.34)]"
          />

          <aside className="fixed right-0 top-0 z-50 flex h-dvh w-full max-w-[550px] flex-col border-l border-[rgba(36,68,62,0.1)] bg-[#fbfaf7] shadow-[-24px_0_60px_rgba(15,23,42,0.16)]">
            <div className="border-b border-[rgba(36,68,62,0.1)] px-5 py-5">
              <div className="flex items-center justify-between gap-4">
                <h1 className="text-[24px] leading-[0.96] tracking-[-0.04em] text-[var(--color-trust)]">
                  Configuracoes
                </h1>
                <button
                  type="button"
                  aria-label="Fechar drawer"
                  onClick={() => setIsDrawerOpen(false)}
                  className="flex h-11 w-11 shrink-0 items-center justify-center border border-[rgba(36,68,62,0.12)] bg-white text-[var(--color-trust)]"
                >
                  <X className="h-4 w-4" strokeWidth={1.9} />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                {[
                  { key: "global", label: "Config globais" },
                  { key: "layout", label: "Layout" },
                  { key: "page", label: activePageDefinition?.label ?? "Pagina" },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setSelectedTab(item.key as DrawerTabKey)}
                    className={`border px-3 py-2 text-center text-[10px] font-semibold uppercase tracking-[0.18em] ${
                      selectedTab === item.key
                        ? "border-[rgba(36,68,62,0.12)] bg-[var(--color-trust)] text-[var(--color-transparency)]"
                        : "border-[rgba(36,68,62,0.1)] bg-white text-[rgba(36,68,62,0.58)]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              {selectedTab === "global" ? (
                <div className="grid gap-4">
                  <DrawerCard
                    eyebrow="aparencia"
                    title="Aparencia global"
                    description="Paleta, pattern e tokens compartilhados pelas paginas."
                    icon={<Settings2 className="h-4 w-4" strokeWidth={1.9} />}
                  >
                    <InnerPanel
                      eyebrow="pattern"
                      title="Pattern"
                      description="Define a textura base aplicada ao preview do site e o comportamento de parallax."
                    >
                      <label className="block">
                        <span className="sr-only">Selecionar pattern global</span>
                        <select
                          value={selectedPattern}
                          onChange={(event) =>
                            setSelectedPattern(event.target.value as HomeLayoutPattern)
                          }
                          className="mt-2 h-12 w-full cursor-pointer border border-[rgba(36,68,62,0.08)] bg-white px-4 text-[13px] text-[var(--color-trust)] outline-none"
                        >
                          {HOME_LAYOUT_PATTERN_OPTIONS.map((patternOption) => (
                            <option key={patternOption.value} value={patternOption.value}>
                              {patternOption.label}
                            </option>
                          ))}
                        </select>
                      </label>

                      <button
                        type="button"
                        onClick={() => setIsParallaxEnabled((currentValue) => !currentValue)}
                        aria-pressed={isParallaxEnabled}
                        className="mt-3 flex w-full cursor-pointer items-center justify-between gap-3 border border-[rgba(36,68,62,0.08)] bg-white px-4 py-3 text-left"
                      >
                        <span>
                          <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-humanity)]">
                            Parallax
                          </span>
                          <span className="mt-1 block text-[13px] text-[var(--color-trust)]">
                            {isParallaxEnabled ? "Ativado" : "Desativado"}
                          </span>
                        </span>

                        <span
                          className={`relative flex h-6 w-11 shrink-0 items-center border transition-colors ${
                            isParallaxEnabled
                              ? "border-[rgba(160,128,93,0.32)] bg-[rgba(160,128,93,0.18)]"
                              : "border-[rgba(36,68,62,0.12)] bg-[rgba(36,68,62,0.08)]"
                          }`}
                        >
                          <span
                            className={`absolute top-1/2 h-4 w-4 -translate-y-1/2 border bg-white transition-all ${
                              isParallaxEnabled
                                ? "left-[22px] border-[rgba(160,128,93,0.28)]"
                                : "left-[3px] border-[rgba(36,68,62,0.14)]"
                            }`}
                          />
                        </span>
                      </button>
                    </InnerPanel>

                    <div className="mt-4">
                      <InnerPanel
                        eyebrow="color palette"
                        title="Color palette"
                        description="Seletores de cor funcionais para a paleta global do preset."
                      >
                        <div className="grid gap-2">
                          {HOME_LAYOUT_COLOR_TOKEN_OPTIONS.map((token) => (
                            <ColorTokenRow
                              key={token.value}
                              hex={globalPalette[token.value]}
                              label={token.label}
                              onChange={(value) => handleGlobalColorChange(token.value, value)}
                            />
                          ))}
                        </div>
                      </InnerPanel>
                    </div>
                  </DrawerCard>
                </div>
              ) : selectedTab === "layout" ? (
                <div className="grid gap-4">
                  <DrawerCard
                    eyebrow="layout"
                    title="Layout estrutural"
                    description="Header, rodape e regras estruturais compartilhadas."
                    icon={<Settings2 className="h-4 w-4" strokeWidth={1.9} />}
                  >
                    <div className="grid gap-3">
                      <FakeSelect label="Header" value="Normal · logo principal" />
                      <FakeSelect label="Rodape" value="Default · background foco" />
                      <FakeSelect label="Comportamento" value="Preset local com draft" />
                    </div>
                  </DrawerCard>

                  <DrawerCard
                    eyebrow="preset"
                    title="Persistencia e intercambio"
                    description="Acoes globais do preset ficam aqui, fora da aba de pagina."
                    icon={<Copy className="h-4 w-4" strokeWidth={1.9} />}
                  >
                    <div className="grid gap-2">
                      <ActionRow
                        icon={<Copy className="h-3.5 w-3.5" strokeWidth={1.9} />}
                        label="Exportar JSON"
                      />
                      <ActionRow
                        icon={<Upload className="h-3.5 w-3.5" strokeWidth={1.9} />}
                        label="Importar preset"
                      />
                      <ActionRow
                        icon={<ChevronDown className="h-3.5 w-3.5" strokeWidth={1.9} />}
                        label="Restaurar default"
                      />
                    </div>
                  </DrawerCard>
                </div>
              ) : (
                <div className="grid gap-4">
                  <DrawerCard
                    eyebrow="pagina"
                    title={activePageDefinition?.title ?? "Configuracao da pagina"}
                    description={
                      activePageDefinition?.description ??
                      "Configuracoes especificas da pagina atual."
                    }
                    icon={<Eye className="h-4 w-4" strokeWidth={1.9} />}
                  >
                    <div className="grid gap-2">
                      <StaticRow label="Pagina atual" value={activePageDefinition?.label ?? "Pagina"} />
                      <StaticRow
                        label="Secoes visiveis"
                        value={`${visibleSections} secoes`}
                      />
                      <StaticRow label="Itens ocultos" value={`${hiddenSections} ocultas`} />
                    </div>
                  </DrawerCard>

                  {activePageKey === "home" ? (
                    <DrawerCard
                      eyebrow="hero"
                      title="Hero da home"
                      description="A home continua com um grupo proprio para hero antes da lista geral de secoes."
                      icon={<Eye className="h-4 w-4" strokeWidth={1.9} />}
                    >
                      <div className="grid gap-3">
                        <FakeSelect label="Hero style" value="Editorial com imagem em destaque" />
                        <FakeSelect label="Hero background" value="Foco" />
                        <FakeSelect
                          label="Hero divider"
                          value={HOME_HERO_DIVIDER_STYLE_OPTIONS[2]?.label ?? "Painel de destaques"}
                        />
                      </div>
                    </DrawerCard>
                  ) : null}

                  <DrawerCard
                    eyebrow="secoes"
                    title="Ordem, visibilidade e variacao"
                    description="Lista local da pagina atual. O reorder fica contextual, sem misturar outras paginas."
                    icon={<ArrowUpDown className="h-4 w-4" strokeWidth={1.9} />}
                  >
                    <DndContext
                      sensors={sensors}
                      collisionDetection={closestCenter}
                      onDragEnd={handleSectionDragEnd}
                    >
                      <SortableContext items={sectionIds} strategy={verticalListSortingStrategy}>
                        <div className="grid gap-2">
                          {selectedSections.map((section, index) => (
                            <SortableSectionItem
                              key={section.key}
                              index={index}
                              section={section}
                            />
                          ))}
                        </div>
                      </SortableContext>
                    </DndContext>
                  </DrawerCard>
                </div>
              )}
            </div>
          </aside>
        </>
      ) : null}
    </section>
  );
}

function ColorTokenRow({
  hex,
  label,
  onChange,
}: Readonly<{
  hex: string;
  label: string;
  onChange: (value: string) => void;
}>) {
  return (
    <label className="flex cursor-pointer items-center gap-3 border border-[rgba(36,68,62,0.08)] bg-white px-3 py-3">
      <input
        type="color"
        value={hex}
        onChange={(event) => onChange(event.target.value)}
        className="h-8 w-8 cursor-pointer border border-[rgba(36,68,62,0.14)] bg-transparent p-0"
        aria-label={`Selecionar cor para ${label}`}
      />

      <span className="min-w-0 flex-1">
        <span className="block text-[13px] font-medium text-[var(--color-trust)]">{label}</span>
        <span className="mt-1 block text-[11px] uppercase tracking-[0.14em] text-[rgba(36,68,62,0.52)]">
          {hex}
        </span>
      </span>
    </label>
  );
}

function SortableSectionItem({
  index,
  section,
}: Readonly<{
  index: number;
  section: StyleSectionConfigDefinition;
}>) {
  const [isVisible, setIsVisible] = useState(true);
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
    <div
      ref={setNodeRef}
      style={style}
      className={`border bg-white px-4 py-3 ${
        isDragging
          ? "border-[rgba(160,128,93,0.3)] shadow-[0_18px_36px_rgba(160,128,93,0.18)]"
          : "border-[rgba(36,68,62,0.08)]"
      }`}
    >
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={`Reordenar secao ${section.label}`}
          className="flex shrink-0 cursor-grab touch-none flex-col items-center gap-1 border border-[rgba(160,128,93,0.16)] bg-[rgba(160,128,93,0.06)] px-2 py-2 text-[var(--color-elegance)] active:cursor-grabbing"
          {...attributes}
          {...listeners}
        >
          <GripVertical className="h-4 w-4" strokeWidth={1.8} />
          <GripVertical className="h-4 w-4 -mt-2" strokeWidth={1.8} />
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[13px] font-medium text-[var(--color-trust)]">
                {String(index + 1).padStart(2, "0")} {section.label}
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[rgba(36,68,62,0.5)]">
                {section.variants.length} variacoes · divider{" "}
                {section.divider ? "configuravel" : "nao aplicavel"}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsVisible((currentValue) => !currentValue)}
              aria-pressed={isVisible}
              className={`cursor-pointer border px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] transition-colors ${
                isVisible
                  ? "border-[rgba(160,128,93,0.24)] bg-[rgba(160,128,93,0.08)] text-[var(--color-elegance)]"
                  : "border-[rgba(36,68,62,0.12)] bg-white text-[rgba(36,68,62,0.62)]"
              }`}
            >
              {isVisible ? "esconder" : "mostrar"}
            </button>
          </div>

          {isDragging ? (
            <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-[var(--color-elegance)]">
              arrastando para reordenar
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function DrawerCard({
  description,
  eyebrow,
  icon,
  title,
  children,
}: Readonly<{
  children: React.ReactNode;
  description: string;
  eyebrow: string;
  icon: React.ReactNode;
  title: string;
}>) {
  return (
    <section className="border border-[rgba(36,68,62,0.1)] bg-white p-4">
      <div className="flex items-center gap-2 text-[var(--color-elegance)]">
        {icon}
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em]">{eyebrow}</p>
      </div>
      <h2 className="mt-3 text-[20px] leading-[1.02] tracking-[-0.03em] text-[var(--color-trust)]">
        {title}
      </h2>
      <p className="mt-2 text-[13px] leading-[1.7] text-[rgba(36,68,62,0.68)]">
        {description}
      </p>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function InnerPanel({
  children,
  description,
  eyebrow,
  title,
}: Readonly<{
  children: React.ReactNode;
  description: string;
  eyebrow: string;
  title: string;
}>) {
  return (
    <div className="border border-[rgba(36,68,62,0.08)] bg-[#fdfcf9] p-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-humanity)]">
        {eyebrow}
      </p>
      <h3 className="mt-3 text-[18px] leading-[1.04] tracking-[-0.03em] text-[var(--color-trust)]">
        {title}
      </h3>
      <p className="mt-2 text-[13px] leading-[1.7] text-[rgba(36,68,62,0.68)]">
        {description}
      </p>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function StaticRow({
  label,
  value,
}: Readonly<{
  label: string;
  value: string;
}>) {
  return (
    <div className="flex items-center justify-between gap-3 border border-[rgba(36,68,62,0.08)] bg-white px-4 py-3">
      <span className="text-[12px] uppercase tracking-[0.16em] text-[rgba(36,68,62,0.56)]">
        {label}
      </span>
      <span className="text-[13px] font-medium text-[var(--color-trust)]">{value}</span>
    </div>
  );
}

function FakeSelect({
  label,
  value,
}: Readonly<{
  label: string;
  value: string;
}>) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-humanity)]">
        {label}
      </p>
      <div className="mt-2 flex items-center justify-between gap-3 border border-[rgba(36,68,62,0.08)] bg-white px-4 py-3">
        <span className="text-[13px] text-[var(--color-trust)]">{value}</span>
        <ChevronDown className="h-4 w-4 shrink-0 text-[var(--color-elegance)]" strokeWidth={1.9} />
      </div>
    </div>
  );
}

function ActionRow({
  icon,
  label,
}: Readonly<{
  icon: React.ReactNode;
  label: string;
}>) {
  return (
    <div className="flex items-center gap-3 border border-[rgba(36,68,62,0.08)] bg-white px-4 py-3 text-[13px] font-medium text-[var(--color-trust)]">
      <span className="text-[var(--color-elegance)]">{icon}</span>
      <span>{label}</span>
    </div>
  );
}
