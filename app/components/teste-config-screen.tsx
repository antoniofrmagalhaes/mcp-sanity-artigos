"use client";

import { useEffect, useState } from "react";
import { ChevronDown, GripVertical, Layers3, SlidersHorizontal, X } from "lucide-react";

const STRUCTURE_ITEMS = [
  { label: "Header", value: "Normal", tone: "Escopo global" },
  { label: "Hero", value: "Estilo 2", tone: "Home" },
  { label: "Servicos", value: "Variação default", tone: "Home" },
  { label: "FAQ", value: "Centralizado", tone: "Home" },
  { label: "Rodape", value: "Default", tone: "Global" },
] as const;

const SECTION_ITEMS = [
  { label: "Hero", meta: "Ativa · foco · estilo_2" },
  { label: "Cards de destaque", meta: "Ativa · none · default" },
  { label: "Sobre", meta: "Ativa · foco · default" },
  { label: "Servicos", meta: "Ativa · none · default" },
  { label: "Depoimentos", meta: "Ativa · none · default" },
  { label: "FAQ", meta: "Ativa · none · centralizado" },
] as const;

const TOKEN_ITEMS = [
  { name: "Authority", value: "#24443e" },
  { name: "Gold accent", value: "#a0805d" },
  { name: "Sand accent", value: "#cbaa8b" },
  { name: "Background", value: "#f7f1e8" },
] as const;

export default function TesteConfigScreen() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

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

  return (
    <section className="pattern-surface relative min-h-dvh overflow-hidden bg-[var(--color-background)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(circle at top left, rgba(160,128,93,0.16), transparent 28%), radial-gradient(circle at 82% 18%, rgba(36,68,62,0.12), transparent 24%), linear-gradient(180deg, rgba(247,244,239,0.35) 0%, rgba(247,241,232,0.92) 100%)",
        }}
      />

      <div className="relative grid min-h-dvh w-full lg:grid-cols-[minmax(0,1fr)_420px]">
        <div className="relative flex min-h-dvh items-center justify-center px-6 py-10 lg:px-10">
          <DummyPreview />

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="pointer-events-auto action-base type-action-label cta-primary-gold min-w-[240px] cursor-pointer"
            >
              configuracoes
            </button>
          </div>
        </div>

        <div className="hidden border-l border-[rgba(36,68,62,0.08)] bg-[rgba(251,250,247,0.82)] backdrop-blur-sm lg:block" />
      </div>

      {isDrawerOpen ? (
        <>
          <button
            type="button"
            aria-label="Fechar configuracoes"
            onClick={() => setIsDrawerOpen(false)}
            className="fixed inset-0 z-40 bg-[rgba(17,27,24,0.34)] backdrop-blur-[2px]"
          />

          <aside className="fixed right-0 top-0 z-50 flex h-dvh w-full max-w-[440px] flex-col border-l border-[rgba(36,68,62,0.1)] bg-[#fbfaf7] shadow-[-24px_0_60px_rgba(15,23,42,0.16)] animate-fade-up sm:w-[440px]">
            <div className="border-b border-[rgba(36,68,62,0.1)] px-5 py-5 sm:px-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="type-kicker-centered text-[var(--color-elegance)]">
                    etapa 1
                  </p>
                  <h1 className="mt-3 text-[28px] leading-[0.95] tracking-[-0.04em] text-[var(--color-trust)] sm:text-[34px]">
                    Layout da nova configuracao
                  </h1>
                  <p className="mt-3 max-w-[28rem] text-[14px] leading-[1.7] text-[rgba(36,68,62,0.78)]">
                    Drawer nativo, estrutura fixa e preview visivel ao fundo para validar a
                    experiencia antes da migracao da config real.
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
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
              <div className="grid gap-4">
                <ConfigPanel
                  icon={<Layers3 className="h-4 w-4" strokeWidth={1.9} />}
                  title="Estrutura"
                  description="Agrupamento principal da futura configuracao."
                >
                  <div className="grid gap-3">
                    {STRUCTURE_ITEMS.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between gap-4 border border-[rgba(36,68,62,0.08)] bg-white px-4 py-3"
                      >
                        <div>
                          <p className="text-[14px] font-medium text-[var(--color-trust)]">
                            {item.label}
                          </p>
                          <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[var(--color-humanity)]">
                            {item.tone}
                          </p>
                        </div>

                        <button
                          type="button"
                          className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-trust)]"
                        >
                          {item.value}
                          <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.9} />
                        </button>
                      </div>
                    ))}
                  </div>
                </ConfigPanel>

                <ConfigPanel
                  icon={<SlidersHorizontal className="h-4 w-4" strokeWidth={1.9} />}
                  title="Ordem das secoes"
                  description="Simulacao da lista reordenavel do preview."
                >
                  <div className="grid gap-2">
                    {SECTION_ITEMS.map((item, index) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-3 border border-[rgba(36,68,62,0.08)] bg-white px-4 py-3"
                      >
                        <GripVertical className="h-4 w-4 shrink-0 text-[rgba(160,128,93,0.8)]" />
                        <div className="min-w-0 flex-1">
                          <p className="text-[14px] font-medium text-[var(--color-trust)]">
                            {String(index + 1).padStart(2, "0")} {item.label}
                          </p>
                          <p className="mt-1 truncate text-[12px] text-[rgba(36,68,62,0.68)]">
                            {item.meta}
                          </p>
                        </div>
                        <span className="border border-[rgba(160,128,93,0.22)] px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-[var(--color-elegance)]">
                          fixa
                        </span>
                      </div>
                    ))}
                  </div>
                </ConfigPanel>

                <ConfigPanel
                  icon={<div className="h-2.5 w-2.5 bg-[var(--color-elegance)]" />}
                  title="Paleta base"
                  description="Tokens que continuam visiveis durante a edicao."
                >
                  <div className="grid gap-3 sm:grid-cols-2">
                    {TOKEN_ITEMS.map((item) => (
                      <div
                        key={item.name}
                        className="border border-[rgba(36,68,62,0.08)] bg-white p-4"
                      >
                        <div
                          className="h-12 w-full border border-[rgba(36,68,62,0.08)]"
                          style={{ backgroundColor: item.value }}
                        />
                        <p className="mt-3 text-[13px] font-medium text-[var(--color-trust)]">
                          {item.name}
                        </p>
                        <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[rgba(36,68,62,0.54)]">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </ConfigPanel>
              </div>
            </div>

            <div className="border-t border-[rgba(36,68,62,0.1)] px-5 py-4 sm:px-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[12px] leading-[1.6] text-[rgba(36,68,62,0.68)]">
                  Proxima etapa: conectar essa hierarquia com a config real.
                </p>
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  className="action-base type-action-label cta-solid-dark cursor-pointer"
                >
                  fechar
                </button>
              </div>
            </div>
          </aside>
        </>
      ) : null}
    </section>
  );
}

function ConfigPanel({
  children,
  description,
  icon,
  title,
}: Readonly<{
  children: React.ReactNode;
  description: string;
  icon: React.ReactNode;
  title: string;
}>) {
  return (
    <section className="border border-[rgba(36,68,62,0.1)] bg-[rgba(255,255,255,0.64)] p-4 backdrop-blur-sm sm:p-5">
      <div className="flex items-center gap-3 text-[var(--color-elegance)]">
        {icon}
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em]">{title}</p>
      </div>
      <p className="mt-3 text-[13px] leading-[1.7] text-[rgba(36,68,62,0.72)]">{description}</p>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function DummyPreview() {
  return (
    <div className="mx-auto flex w-full max-w-[1320px] items-center">
      <div className="grid w-full gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)] lg:gap-10">
        <div className="border border-[rgba(36,68,62,0.1)] bg-[rgba(247,244,239,0.82)] p-6 shadow-[0_30px_90px_rgba(36,68,62,0.08)] backdrop-blur-[1px] sm:p-8 lg:p-12">
          <div className="section-kicker-inline">
            <span className="section-kicker-inline-label">Preview home</span>
          </div>

          <h2 className="type-section-title mt-6 max-w-[12ch] text-[var(--color-trust)]">
            Novo painel lateral para configuracoes do site.
          </h2>

          <p className="type-section-body mt-6 max-w-[58ch] text-[rgba(36,68,62,0.8)]">
            O objetivo desta etapa e validar a navegacao por drawer, manter o preview
            visivel durante a edicao e reduzir a friccao de abrir, configurar e fechar
            uma tela inteira.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <PreviewMetric label="overlay" value="ativo" />
            <PreviewMetric label="drawer" value="direita" />
            <PreviewMetric label="estado" value="dummy" />
          </div>
        </div>

        <div className="grid gap-4">
          <div className="card-surface-warm grid gap-4 p-5 sm:p-6">
            <p className="type-kicker-centered text-[var(--color-elegance)]">hero</p>
            <h3 className="type-card-title text-[var(--color-trust)]">
              Preview permanece legivel por tras do overlay.
            </h3>
            <p className="type-card-body text-[rgba(36,68,62,0.75)]">
              Isso ajuda a perceber contraste, espacamento e hierarquia sem trocar de
              contexto.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="border border-[rgba(36,68,62,0.08)] bg-[rgba(255,255,255,0.8)] p-5">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-humanity)]">
                secoes
              </p>
              <p className="mt-3 text-[18px] leading-[1.05] tracking-[-0.03em] text-[var(--color-trust)]">
                Reordenacao e visibilidade agrupadas no mesmo fluxo.
              </p>
            </div>

            <div className="border border-[rgba(36,68,62,0.08)] bg-[rgba(36,68,62,0.92)] p-5 text-[var(--color-transparency)]">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[rgba(247,244,239,0.72)]">
                paleta
              </p>
              <p className="mt-3 text-[18px] leading-[1.05] tracking-[-0.03em]">
                Tokens principais continuam expostos durante o ajuste.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PreviewMetric({
  label,
  value,
}: Readonly<{
  label: string;
  value: string;
}>) {
  return (
    <div className="border border-[rgba(36,68,62,0.08)] bg-white/70 p-4">
      <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-humanity)]">
        {label}
      </p>
      <p className="mt-2 text-[18px] font-medium tracking-[-0.03em] text-[var(--color-trust)]">
        {value}
      </p>
    </div>
  );
}
