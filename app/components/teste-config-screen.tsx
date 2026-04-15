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
  Layers3,
  Palette,
  PanelsTopLeft,
  Upload,
  X,
} from "lucide-react";
import {
  HOME_HERO_DIVIDER_STYLE_OPTIONS,
  HOME_LAYOUT_COLOR_TOKEN_OPTIONS,
  HOME_LAYOUT_PATTERN_OPTIONS,
  PAGE_SECTION_DEFINITIONS,
  SITE_PAGE_DEFINITIONS,
  type StyleSectionConfigDefinition,
} from "@/app/home-layout/config";

export default function TesteConfigScreen() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const selectedPage = SITE_PAGE_DEFINITIONS[0];
  const [selectedSections, setSelectedSections] = useState(PAGE_SECTION_DEFINITIONS.home);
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

    setSelectedSections((currentSections) => {
      const oldIndex = currentSections.findIndex((section) => section.key === active.id);
      const newIndex = currentSections.findIndex((section) => section.key === over.id);

      if (oldIndex < 0 || newIndex < 0) {
        return currentSections;
      }

      return arrayMove(currentSections, oldIndex, newIndex);
    });
  };

  return (
    <section className="flex min-h-dvh w-full items-center justify-center bg-[var(--color-background)]">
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

          <aside className="fixed right-0 top-0 z-50 flex h-dvh w-full max-w-[440px] flex-col border-l border-[rgba(36,68,62,0.1)] bg-[#fbfaf7] shadow-[-24px_0_60px_rgba(15,23,42,0.16)]">
            <div className="border-b border-[rgba(36,68,62,0.1)] px-5 py-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-humanity)]">
                    etapa 1
                  </p>
                  <h1 className="mt-2 text-[24px] leading-[0.96] tracking-[-0.04em] text-[var(--color-trust)]">
                    configuracoes
                  </h1>
                  <p className="mt-3 text-[13px] leading-[1.7] text-[rgba(36,68,62,0.7)]">
                    Planejamento dummy da view do drawer com base na estrutura atual e
                    nos proximos grupos de configuracao.
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Fechar drawer"
                  onClick={() => setIsDrawerOpen(false)}
                  className="flex h-11 w-11 shrink-0 items-center justify-center border border-[rgba(36,68,62,0.12)] bg-white text-[var(--color-trust)]"
                >
                  <X className="h-4 w-4" strokeWidth={1.9} />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-2">
                {[
                  { label: "Global", active: true },
                  { label: "Pagina", active: true },
                  { label: "Secoes", active: true },
                  { label: "Preset", active: false },
                ].map((item) => (
                  <div
                    key={item.label}
                    className={`border px-3 py-2 text-center text-[10px] font-semibold uppercase tracking-[0.18em] ${
                      item.active
                        ? "border-[rgba(36,68,62,0.12)] bg-[var(--color-trust)] text-[var(--color-transparency)]"
                        : "border-[rgba(36,68,62,0.1)] bg-white text-[rgba(36,68,62,0.58)]"
                    }`}
                  >
                    {item.label}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              <div className="grid gap-4">
                <DrawerCard
                  eyebrow="escopo"
                  title="Contexto de edicao"
                  description="A view precisa separar o que e global, o que pertence a pagina atual e o que pertence a cada secao."
                  icon={<PanelsTopLeft className="h-4 w-4" strokeWidth={1.9} />}
                >
                  <div className="grid gap-2">
                    <StaticRow label="Escopo atual" value="Preset do site" />
                    <StaticRow label="Pagina em foco" value={selectedPage.label} />
                    <StaticRow
                      label="Estrutura da pagina"
                      value={`${visibleSections} secoes visiveis`}
                    />
                    <StaticRow label="Itens ocultos" value={`${hiddenSections} ocultas`} />
                  </div>
                </DrawerCard>

                <DrawerCard
                  eyebrow="paginas"
                  title="Troca rapida de pagina"
                  description="Hoje a config trabalha por pagina. O drawer precisa expor isso sem virar uma navegacao pesada."
                  icon={<Layers3 className="h-4 w-4" strokeWidth={1.9} />}
                >
                  <div className="flex flex-wrap gap-2">
                    {SITE_PAGE_DEFINITIONS.map((page) => {
                      const isActive = page.key === selectedPage.key;

                      return (
                        <div
                          key={page.key}
                          className={`border px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] ${
                            isActive
                              ? "border-[rgba(36,68,62,0.12)] bg-[var(--color-trust)] text-[var(--color-transparency)]"
                              : "border-[rgba(36,68,62,0.12)] bg-white text-[var(--color-trust)]"
                          }`}
                        >
                          {page.label}
                        </div>
                      );
                    })}
                  </div>
                </DrawerCard>

                <DrawerCard
                  eyebrow="global"
                  title="Aparencia global"
                  description="Agrupa o que se repete em todas as paginas: pattern, paleta, header e rodape."
                  icon={<Palette className="h-4 w-4" strokeWidth={1.9} />}
                >
                  <div className="grid gap-3">
                    <FakeSelect
                      label="Pattern"
                      value={HOME_LAYOUT_PATTERN_OPTIONS[0]?.label ?? "Sem padrao"}
                    />
                    <FakeSelect label="Header" value="Normal · logo principal" />
                    <FakeSelect label="Rodape" value="Default · background foco" />
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {HOME_LAYOUT_COLOR_TOKEN_OPTIONS.slice(0, 4).map((token) => (
                      <div
                        key={token.value}
                        className="border border-[rgba(36,68,62,0.08)] bg-white p-3"
                      >
                        <div
                          className="h-8 border border-[rgba(36,68,62,0.08)]"
                          style={{ backgroundColor: token.defaultHex }}
                        />
                        <p className="mt-2 text-[11px] font-medium text-[var(--color-trust)]">
                          {token.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </DrawerCard>

                <DrawerCard
                  eyebrow="pagina"
                  title="Configuracao da home"
                  description="A home tem um bloco proprio para hero e depois uma lista administravel de secoes."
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

                <DrawerCard
                  eyebrow="secoes"
                  title="Ordem, visibilidade e variacao"
                  description="O grupo mais frequente de uso hoje e tende a crescer. Precisa ficar escaneavel e reordenavel."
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

                <DrawerCard
                  eyebrow="preset"
                  title="Persistencia e intercambio"
                  description="Como a config atual salva draft local e importa/exporta JSON, essa area merece um bloco proprio no drawer."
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
            </div>
          </aside>
        </>
      ) : null}
    </section>
  );
}

function SortableSectionItem({
  index,
  section,
}: Readonly<{
  index: number;
  section: StyleSectionConfigDefinition;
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

            <div className="border border-[rgba(160,128,93,0.18)] px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-[var(--color-elegance)]">
              ativa
            </div>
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
