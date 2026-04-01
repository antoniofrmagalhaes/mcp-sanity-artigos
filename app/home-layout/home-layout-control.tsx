"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Copy, RotateCcw } from "lucide-react";
import {
  HOME_LAYOUT_COLOR_TOKEN_OPTIONS,
  HOME_LAYOUT_PATTERN_OPTIONS,
  HOME_SECTION_DEFINITIONS,
} from "./config";
import { useHomeLayout } from "./context";
import { stringifyHomeLayoutPreset } from "./preset";

export default function HomeLayoutControl() {
  const {
    preset,
    setPattern,
    setParallaxEnabled,
    setColorPaletteValue,
    setHeroBackgroundStyle,
    setHeroBackgroundToken,
    setHeaderType,
    setBottomBackgroundStyle,
    setSectionEnabled,
    setSectionVariant,
    setSectionDividerVisibility,
    moveSection,
    importPresetFromJson,
    resetToDefaultPreset,
  } = useHomeLayout();
  const [isOpen, setIsOpen] = useState(false);
  const [importValue, setImportValue] = useState("");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [feedbackTone, setFeedbackTone] = useState<"success" | "error" | "muted">(
    "muted",
  );

  const sortedSections = [...preset.sections].sort((left, right) => left.order - right.order);
  const exportValue = stringifyHomeLayoutPreset(preset);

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

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        type="button"
        onClick={() => setIsOpen((currentValue) => !currentValue)}
        className="border border-[rgba(36,68,62,0.12)] bg-[var(--color-trust)] px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#f7f4ef] shadow-[0_18px_40px_rgba(15,23,42,0.18)]"
      >
        {isOpen ? "Fechar layout" : "Abrir layout"}
      </button>

      {isOpen ? (
        <div className="mt-3 max-h-[80vh] w-[min(92vw,420px)] overflow-y-auto border border-[rgba(36,68,62,0.12)] bg-[#fbfaf7] p-4 shadow-[0_22px_50px_rgba(15,23,42,0.18)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-humanity)]">
                Home layout
              </p>
              <h2 className="mt-2 text-[24px] font-semibold leading-[1] tracking-[-0.04em] text-[var(--color-trust)]">
                Preset da home
              </h2>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 border border-[rgba(36,68,62,0.12)] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-trust)]"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.9} />
              Default
            </button>
          </div>

          <p className="mt-3 text-[13px] leading-[1.6] text-[rgba(36,68,62,0.7)]">
            Controle apenas layout da home: visibilidade, ordem e variantes.
          </p>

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

          <section className="mt-5 border border-[rgba(36,68,62,0.1)] bg-white p-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-humanity)]">
              Color Palette
            </p>

            <div className="mt-4 grid gap-2">
              {HOME_LAYOUT_COLOR_TOKEN_OPTIONS.map((colorOption) => {
                const currentHex =
                  preset.colorPalette[colorOption.value] ?? colorOption.defaultHex;

                return (
                  <label
                    key={colorOption.value}
                    className="flex items-center gap-3 border border-[rgba(36,68,62,0.12)] bg-[#fcfbf8] px-3 py-3"
                  >
                    <span
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 border border-[rgba(36,68,62,0.14)]"
                      style={{ backgroundColor: currentHex }}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13px] font-medium text-[var(--color-trust)]">
                        {colorOption.label}
                      </span>
                      <span className="block text-[11px] uppercase tracking-[0.14em] text-[rgba(36,68,62,0.52)]">
                        {currentHex}
                      </span>
                    </span>
                    <input
                      type="color"
                      value={currentHex}
                      onChange={(event) =>
                        setColorPaletteValue(colorOption.value, event.target.value)
                      }
                      className="h-9 w-9 cursor-pointer border-0 bg-transparent p-0"
                      aria-label={`Selecionar cor para ${colorOption.label}`}
                    />
                  </label>
                );
              })}
            </div>
          </section>

          <section className="mt-5 border border-[rgba(36,68,62,0.1)] bg-white p-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-humanity)]">
              Hero
            </p>

            <label className="mt-3 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-humanity)]">
              Background
            </label>

            <select
              value={preset.hero.backgroundStyle}
              onChange={(event) =>
                setHeroBackgroundStyle(
                  event.target.value as typeof preset.hero.backgroundStyle,
                )
              }
              className="mt-2 h-11 w-full border border-[rgba(36,68,62,0.12)] bg-white px-3 text-[14px] text-[var(--color-trust)] outline-none"
            >
              <option value="none">Sem</option>
              <option value="foco">Foco</option>
              <option value="fill">Fill</option>
            </select>

            <label className="mt-4 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-humanity)]">
              Background color
            </label>

            <select
              value={preset.hero.backgroundToken}
              onChange={(event) =>
                setHeroBackgroundToken(
                  event.target.value as typeof preset.hero.backgroundToken,
                )
              }
              className="mt-2 h-11 w-full border border-[rgba(36,68,62,0.12)] bg-white px-3 text-[14px] text-[var(--color-trust)] outline-none"
            >
              {HOME_LAYOUT_COLOR_TOKEN_OPTIONS.map((colorOption) => (
                <option key={colorOption.value} value={colorOption.value}>
                  {colorOption.label}
                </option>
              ))}
            </select>
          </section>

          <section className="mt-5 border border-[rgba(36,68,62,0.1)] bg-white p-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-humanity)]">
              Pattern
            </p>

            <label className="mt-3 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-humanity)]">
              Visualizacao
            </label>

            <select
              value={preset.pattern}
              onChange={(event) => setPattern(event.target.value as typeof preset.pattern)}
              className="mt-2 h-11 w-full border border-[rgba(36,68,62,0.12)] bg-white px-3 text-[14px] text-[var(--color-trust)] outline-none"
            >
              {HOME_LAYOUT_PATTERN_OPTIONS.map((patternOption) => (
                <option key={patternOption.value} value={patternOption.value}>
                  {patternOption.label}
                </option>
              ))}
            </select>

            <label className="mt-4 flex items-center gap-2 text-[12px] font-medium text-[var(--color-trust)]">
              <input
                type="checkbox"
                checked={preset.parallaxEnabled}
                onChange={(event) => setParallaxEnabled(event.target.checked)}
              />
              Ativar parallax
            </label>
          </section>

          <section className="mt-5 border border-[rgba(36,68,62,0.1)] bg-white p-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-humanity)]">
              Header
            </p>

            <label className="mt-3 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-humanity)]">
              Tipo
            </label>

            <select
              value={preset.header.type}
              onChange={(event) =>
                setHeaderType(event.target.value as typeof preset.header.type)
              }
              className="mt-2 h-11 w-full border border-[rgba(36,68,62,0.12)] bg-white px-3 text-[14px] text-[var(--color-trust)] outline-none"
            >
              <option value="normal">Normal</option>
              <option value="sticky">Sticky</option>
            </select>
          </section>

          <section className="mt-5 border border-[rgba(36,68,62,0.1)] bg-white p-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-humanity)]">
              Bottom
            </p>

            <label className="mt-3 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-humanity)]">
              Background
            </label>

            <select
              value={preset.bottom.backgroundStyle}
              onChange={(event) =>
                setBottomBackgroundStyle(
                  event.target.value as typeof preset.bottom.backgroundStyle,
                )
              }
              className="mt-2 h-11 w-full border border-[rgba(36,68,62,0.12)] bg-white px-3 text-[14px] text-[var(--color-trust)] outline-none"
            >
              <option value="none">Sem</option>
              <option value="foco">Foco</option>
              <option value="fill">Fill</option>
            </select>
          </section>

          <div className="mt-5 space-y-3">
            {sortedSections.map((section, index) => {
              const definition = HOME_SECTION_DEFINITIONS.find(
                (sectionDefinition) => sectionDefinition.key === section.key,
              );

              if (!definition) {
                return null;
              }

              return (
                <article
                  key={section.key}
                  className="border border-[rgba(36,68,62,0.1)] bg-white p-3"
                >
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
                        onChange={(event) =>
                          setSectionEnabled(section.key, event.target.checked)
                        }
                      />
                      Ativa
                    </label>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => moveSection(section.key, "up")}
                      disabled={index === 0}
                      className="inline-flex items-center gap-2 border border-[rgba(36,68,62,0.12)] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-trust)] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.9} />
                      Subir
                    </button>

                    <button
                      type="button"
                      onClick={() => moveSection(section.key, "down")}
                      disabled={index === sortedSections.length - 1}
                      className="inline-flex items-center gap-2 border border-[rgba(36,68,62,0.12)] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-trust)] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.9} />
                      Descer
                    </button>
                  </div>

                  <label className="mt-4 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-humanity)]">
                    Variante
                  </label>

                  <select
                    value={section.variant}
                    onChange={(event) =>
                      setSectionVariant(section.key, event.target.value as typeof section.variant)
                    }
                    className="mt-2 h-11 w-full border border-[rgba(36,68,62,0.12)] bg-white px-3 text-[14px] text-[var(--color-trust)] outline-none"
                  >
                    {definition.variants.map((variant) => (
                      <option key={variant.value} value={variant.value}>
                        {variant.label}
                      </option>
                    ))}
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

          <div className="mt-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-humanity)]">
                Exportar JSON
              </p>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 border border-[rgba(36,68,62,0.12)] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-trust)]"
              >
                <Copy className="h-3.5 w-3.5" strokeWidth={1.9} />
                Copiar
              </button>
            </div>

            <textarea
              value={exportValue}
              readOnly
              className="mt-2 min-h-[180px] w-full border border-[rgba(36,68,62,0.12)] bg-[#f6f3ed] p-3 font-mono text-[12px] leading-[1.6] text-[var(--color-trust)] outline-none"
            />
          </div>

          <div className="mt-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-humanity)]">
              Importar JSON
            </p>

            <textarea
              value={importValue}
              onChange={(event) => setImportValue(event.target.value)}
              placeholder="Cole aqui um preset JSON da home"
              className="mt-2 min-h-[160px] w-full border border-[rgba(36,68,62,0.12)] bg-white p-3 font-mono text-[12px] leading-[1.6] text-[var(--color-trust)] outline-none placeholder:text-[rgba(36,68,62,0.36)]"
            />

            <button
              type="button"
              onClick={handleImport}
              className="mt-3 border border-[rgba(36,68,62,0.12)] bg-[var(--color-trust)] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f7f4ef]"
            >
              Importar preset
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
