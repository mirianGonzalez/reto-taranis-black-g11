"use client";

import React, { useState } from "react";
import {
  Image as ImageIcon,
  Copy,
  Check,
  Eye,
  EyeOff,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { VISUAL_HITL_CHECKLIST, VISUAL_PROMPTS } from "@/data/taranisData";

export function VisualStudioTab() {
  const [selectedId, setSelectedId] = useState<string>(VISUAL_PROMPTS[0].id);
  const [lang, setLang] = useState<"es" | "en">("es");
  const [showOverlay, setShowOverlay] = useState<boolean>(true);
  const [customHeadline, setCustomHeadline] = useState<string>("");
  const [customSubtitle, setCustomSubtitle] = useState<string>("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [visualChecks, setVisualChecks] = useState<Record<string, Record<string, boolean>>>({});

  const activeVisual =
    VISUAL_PROMPTS.find((v) => v.id === selectedId) ?? VISUAL_PROMPTS[0];

  const displayTitle = customHeadline.trim() || activeVisual.sampleOverlayTitle;
  const displaySubtitle = customSubtitle.trim() || activeVisual.sampleOverlaySubtitle;

  const currentChecks = visualChecks[activeVisual.id] ?? {};
  const completedCount = VISUAL_HITL_CHECKLIST.filter((c) => currentChecks[c.id]).length;
  const visualApproved = completedCount === VISUAL_HITL_CHECKLIST.length;

  function toggleVisualCheck(checkId: string) {
    setVisualChecks((prev) => ({
      ...prev,
      [activeVisual.id]: {
        ...(prev[activeVisual.id] ?? {}),
        [checkId]: !(prev[activeVisual.id]?.[checkId] ?? false),
      },
    }));
  }

  async function copyPrompt(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(activeVisual.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Sin acceso al portapapeles
    }
  }

  const overlayPositionClass =
    activeVisual.negativeSpaceZone === "left"
      ? "items-center justify-start text-left pl-6 sm:pl-10 pr-12"
      : activeVisual.negativeSpaceZone === "top"
      ? "items-start justify-center text-center pt-8 px-6"
      : "items-center justify-center text-center px-8";

  return (
    <div className="space-y-6">
      {/* Encabezado de reglas de dirección de arte */}
      <section className="rounded-2xl border border-taranis-border bg-taranis-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-taranis-oak">
              <ImageIcon className="h-3.5 w-3.5" />
              <span>Caso de Uso 2 (CU2) · Dirección Visual In-House</span>
            </div>
            <h2 className="mt-1 font-display text-xl font-semibold text-taranis-ink">
              Estudio Visual Minimalista &amp; Prueba de Espacio Negativo
            </h2>
            <p className="mt-1 text-xs text-taranis-muted">
              Fondos arquitectónicos sin texto alucinado ni productos falsos. Prueba en vivo cómo se superpone la tipografía de marca en las zonas limpias.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-lg border border-taranis-border bg-taranis-bg px-3 py-1.5 text-taranis-ink">
              Paleta: Carbón · Gris Neutro · Blanco Cálido · Madera
            </span>
          </div>
        </div>
      </section>

      {/* Selector de 4 formatos */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {VISUAL_PROMPTS.map((preset) => {
          const isSelected = preset.id === activeVisual.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                setSelectedId(preset.id);
                setCustomHeadline("");
                setCustomSubtitle("");
              }}
              className={`rounded-xl border p-4 text-left transition ${
                isSelected
                  ? "border-taranis-oak bg-taranis-elevated"
                  : "border-taranis-border bg-taranis-surface hover:border-taranis-oak/40"
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-taranis-oak">{preset.channel}</span>
                <span className="rounded bg-taranis-bg px-2 py-0.5 text-[11px] text-taranis-muted">
                  {preset.ratio}
                </span>
              </div>
              <p className="mt-1.5 text-sm font-medium text-taranis-ink">{preset.title}</p>
              <p className="mt-1 text-xs text-taranis-muted line-clamp-2">{preset.usage}</p>
            </button>
          );
        })}
      </div>

      {/* Área principal: previsualizador + prompt + HITL visual */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Vista previa interactiva con overlay de espacio negativo */}
        <div className="rounded-2xl border border-taranis-border bg-taranis-surface p-5 lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-semibold text-taranis-oak">
                Previsualización ({activeVisual.ratio}) · Ref: {activeVisual.filenameRef}
              </span>
              <p className="text-xs text-taranis-muted">{activeVisual.usage}</p>
            </div>
            <button
              type="button"
              onClick={() => setShowOverlay((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-taranis-border bg-taranis-bg px-3 py-1.5 text-xs font-medium text-taranis-ink hover:border-taranis-oak"
            >
              {showOverlay ? (
                <>
                  <EyeOff className="h-3.5 w-3.5 text-taranis-oak" />
                  Ocultar Texto Vectorial
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5 text-taranis-oak" />
                  Probar Texto en Espacio Negativo
                </>
              )}
            </button>
          </div>

          <div className="flex justify-center rounded-xl border border-taranis-border bg-taranis-bg p-4">
            <div
              className={`relative w-full overflow-hidden rounded-lg border border-taranis-border/70 bg-taranis-elevated ${
                activeVisual.ratio === "4:5"
                  ? "max-w-sm aspect-[4/5]"
                  : activeVisual.ratio === "1:1"
                  ? "max-w-md aspect-square"
                  : "aspect-video"
              }`}
            >
              <img
                src={activeVisual.imagePath}
                alt={activeVisual.title}
                className="h-full w-full object-cover"
              />
              {showOverlay && (
                <div
                  className={`absolute inset-0 flex bg-gradient-to-r from-black/55 via-black/25 to-transparent ${overlayPositionClass}`}
                >
                  <div className="max-w-xs space-y-2">
                    <span className="inline-block border border-taranis-oak/60 bg-black/45 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-taranis-oak backdrop-blur-sm">
                      TARANIS BLACK
                    </span>
                    <h3 className="font-display text-lg font-semibold leading-snug text-taranis-ink drop-shadow sm:text-xl">
                      {displayTitle}
                    </h3>
                    <p className="text-xs leading-relaxed text-taranis-ink/85 drop-shadow">
                      {displaySubtitle}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Controles de prueba de texto */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-medium text-taranis-muted">
                Titular de prueba sobre el lienzo
              </label>
              <input
                type="text"
                value={customHeadline}
                onChange={(e) => setCustomHeadline(e.target.value)}
                placeholder={activeVisual.sampleOverlayTitle}
                className="mt-1 w-full rounded-lg border border-taranis-border bg-taranis-bg px-3 py-2 text-xs text-taranis-ink placeholder:text-taranis-muted/60 focus:border-taranis-oak focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-taranis-muted">
                Bajada / CTA de prueba
              </label>
              <input
                type="text"
                value={customSubtitle}
                onChange={(e) => setCustomSubtitle(e.target.value)}
                placeholder={activeVisual.sampleOverlaySubtitle}
                className="mt-1 w-full rounded-lg border border-taranis-border bg-taranis-bg px-3 py-2 text-xs text-taranis-ink placeholder:text-taranis-muted/60 focus:border-taranis-oak focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Prompt Maestro + Checklist HITL Visual */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-taranis-border bg-taranis-surface p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-base font-semibold text-taranis-ink">
                Prompt Maestro Estandarizado
              </h3>
              <div className="flex rounded-lg border border-taranis-border bg-taranis-bg p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setLang("es")}
                  className={`rounded-md px-2.5 py-1 font-medium ${
                    lang === "es"
                      ? "bg-taranis-oak text-taranis-bg"
                      : "text-taranis-muted hover:text-taranis-ink"
                  }`}
                >
                  Español
                </button>
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={`rounded-md px-2.5 py-1 font-medium ${
                    lang === "en"
                      ? "bg-taranis-oak text-taranis-bg"
                      : "text-taranis-muted hover:text-taranis-ink"
                  }`}
                >
                  Inglés (Difusión)
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-taranis-border bg-taranis-bg p-4 text-xs leading-relaxed text-taranis-ink">
              {lang === "es" ? activeVisual.promptEs : activeVisual.promptEn}
            </div>

            <button
              type="button"
              onClick={() =>
                copyPrompt(lang === "es" ? activeVisual.promptEs : activeVisual.promptEn)
              }
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-taranis-oak bg-taranis-oak/15 px-4 py-2.5 text-xs font-semibold text-taranis-oak transition hover:bg-taranis-oak/25"
            >
              {copiedId === activeVisual.id ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  Prompt Visual Copiado
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copiar Prompt Maestro ({lang.toUpperCase()})
                </>
              )}
            </button>

            <p className="text-[11px] leading-relaxed text-taranis-muted">
              Flujo recomendado: generar fondos limpios en DeeVid AI / NightCafe / modelos de difusión y añadir tipografía vectorial en capas separadas.
            </p>
          </div>

          {/* Control HITL Visual */}
          <div className="rounded-2xl border border-taranis-border bg-taranis-surface p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-sm font-semibold text-taranis-ink">
                Control de Calidad Visual (HITL)
              </h4>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  visualApproved
                    ? "bg-emerald-500/15 text-emerald-400"
                    : "bg-taranis-bg text-taranis-muted"
                }`}
              >
                {visualApproved ? (
                  <>
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Asset Validado
                  </>
                ) : (
                  `${completedCount}/${VISUAL_HITL_CHECKLIST.length}`
                )}
              </span>
            </div>

            <div className="space-y-2">
              {VISUAL_HITL_CHECKLIST.map((item) => {
                const checked = Boolean(currentChecks[item.id]);
                return (
                  <label
                    key={item.id}
                    className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 transition ${
                      checked
                        ? "border-emerald-500/40 bg-emerald-500/10"
                        : "border-taranis-border bg-taranis-bg/50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleVisualCheck(item.id)}
                      className="mt-0.5 h-4 w-4 accent-emerald-500"
                    />
                    <div>
                      <span className="flex items-center gap-1 text-xs font-semibold text-taranis-ink">
                        {item.title}
                        {checked && <CheckCircle2 className="h-3 w-3 text-emerald-400" />}
                      </span>
                      <span className="block text-[11px] text-taranis-muted">
                        {item.description}
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
