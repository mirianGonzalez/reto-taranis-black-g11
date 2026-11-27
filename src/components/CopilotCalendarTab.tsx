"use client";

import React, { useMemo, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  Lock,
  ShieldCheck,
  Sparkles,
  FileText,
} from "lucide-react";
import {
  CALENDAR_PIECES,
  ChannelType,
  HITL_CHECKLIST_ITEMS,
  ProductLine,
  SYSTEM_PROMPT_CU1,
  VOICE_PILLARS,
} from "@/data/taranisData";

export function CopilotCalendarTab() {
  const [channelFilter, setChannelFilter] = useState<ChannelType | "Todos">("Todos");
  const [productFilter, setProductFilter] = useState<ProductLine | "Todos">("Todos");
  const [selectedId, setSelectedId] = useState<string>(CALENDAR_PIECES[0].id);

  // Estado real de checklist HITL por cada una de las 12 piezas
  const [checksByPiece, setChecksByPiece] = useState<Record<string, Record<string, boolean>>>({});
  const [approvedIds, setApprovedIds] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showSystemPrompt, setShowSystemPrompt] = useState(false);

  const filteredPieces = useMemo(() => {
    return CALENDAR_PIECES.filter((p) => {
      const okChannel = channelFilter === "Todos" || p.channel === channelFilter;
      const okProduct = productFilter === "Todos" || p.product === productFilter;
      return okChannel && okProduct;
    });
  }, [channelFilter, productFilter]);

  const activePiece =
    filteredPieces.find((p) => p.id === selectedId) ??
    filteredPieces[0] ??
    CALENDAR_PIECES[0];

  const currentChecks = checksByPiece[activePiece.id] ?? {};
  const completedCount = HITL_CHECKLIST_ITEMS.filter((item) => currentChecks[item.id]).length;
  const allChecksPassed = completedCount === HITL_CHECKLIST_ITEMS.length;
  const isApproved = Boolean(approvedIds[activePiece.id]) && allChecksPassed;

  const totalApprovedPieces = CALENDAR_PIECES.filter((p) => approvedIds[p.id]).length;

  function toggleCheck(pieceId: string, checkId: string) {
    setChecksByPiece((prev) => {
      const pieceChecks = prev[pieceId] ?? {};
      const nextValue = !pieceChecks[checkId];
      const nextPieceChecks = { ...pieceChecks, [checkId]: nextValue };

      // Si se desmarca un punto obligatorio, revoca automáticamente la aprobación final
      if (!nextValue) {
        setApprovedIds((old) => ({ ...old, [pieceId]: false }));
      }
      return { ...prev, [pieceId]: nextPieceChecks };
    });
  }

  function handleApprovePiece(pieceId: string) {
    if (!allChecksPassed) return;
    setApprovedIds((prev) => ({ ...prev, [pieceId]: true }));
  }

  async function handleCopyText(key: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Fallback silencioso si el navegador restringe clipboard
    }
  }

  function buildFullOutputText() {
    const o = activePiece.generatedOutput;
    const slidesBlock = o.slides ? `\nLÁMINAS:\n${o.slides.map((s) => `- ${s}`).join("\n")}\n` : "";
    return `CANAL: ${o.canal}\nPÚBLICO: ${o.publico}\nPIEZA:\n${o.pieza}${slidesBlock}\nHASHTAGS: ${o.hashtags}\nTEXTO ALTERNATIVO: ${o.textoAlternativo}\nDATOS A VALIDAR: ${o.datosAValidar}\nNOTA HITL: ${o.notaHitl}`;
  }

  return (
    <div className="space-y-6">
      {/* Barra superior de progreso HITL y pilares de marca */}
      <section className="rounded-2xl border border-taranis-border bg-taranis-surface p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-taranis-oak">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Simulador Offline Precargado · Caso de Uso 1 (CU1)</span>
            </div>
            <h2 className="mt-1 font-display text-xl font-semibold text-taranis-ink">
              Calendario Editorial Diciembre 2026 &amp; Validación HITL Real
            </h2>
            <p className="mt-1 text-xs text-taranis-muted">
              Explora las 12 piezas multicanal precargadas. La aprobación final para publicar permanece bloqueada hasta completar los 4 controles humanos obligatorios.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border border-taranis-border bg-taranis-bg/70 px-4 py-2.5">
              <div className="flex items-center justify-between gap-4 text-xs">
                <span className="text-taranis-muted">Piezas aprobadas HITL</span>
                <span className="font-semibold text-emerald-400">
                  {totalApprovedPieces} / {CALENDAR_PIECES.length}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 w-44 overflow-hidden rounded-full bg-taranis-elevated">
                <div
                  className="h-full rounded-full bg-emerald-400 transition-all"
                  style={{
                    width: `${Math.round((totalApprovedPieces / CALENDAR_PIECES.length) * 100)}%`,
                  }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowSystemPrompt((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-taranis-border bg-taranis-elevated px-3.5 py-2.5 text-xs font-medium text-taranis-ink transition hover:border-taranis-oak/60"
            >
              <FileText className="h-3.5 w-3.5 text-taranis-oak" />
              {showSystemPrompt ? "Ocultar System Prompt" : "Ver System Prompt CU1"}
            </button>
          </div>
        </div>

        {/* 4 Pilares de tono */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {VOICE_PILLARS.map((pillar) => (
            <div
              key={pillar.name}
              className="rounded-xl border border-taranis-border bg-taranis-bg/50 p-3"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-taranis-oak">
                {pillar.name}
              </span>
              <p className="mt-1 text-xs leading-relaxed text-taranis-muted">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {showSystemPrompt && (
          <div className="mt-5 rounded-xl border border-taranis-oak/30 bg-taranis-bg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-taranis-oak">
                Instrucciones Oficiales del Sistema (Gem / Custom GPT)
              </span>
              <button
                type="button"
                onClick={() => handleCopyText("sys-prompt", SYSTEM_PROMPT_CU1)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-taranis-border bg-taranis-surface px-2.5 py-1 text-xs text-taranis-ink hover:border-taranis-oak"
              >
                {copiedId === "sys-prompt" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copiado
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copiar Prompt
                  </>
                )}
              </button>
            </div>
            <pre className="max-h-64 overflow-auto whitespace-pre-wrap rounded-lg bg-taranis-surface p-3 text-xs leading-relaxed text-taranis-muted">
              {SYSTEM_PROMPT_CU1}
            </pre>
          </div>
        )}
      </section>

      {/* Filtros del calendario */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-taranis-border bg-taranis-surface px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-taranis-muted">Canal:</span>
          {(["Todos", "LinkedIn B2B", "Instagram Carrusel", "TikTok / Reels", "Email Marketing"] as const).map(
            (ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => setChannelFilter(ch)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  channelFilter === ch
                    ? "bg-taranis-oak text-taranis-bg"
                    : "bg-taranis-bg text-taranis-muted hover:text-taranis-ink"
                }`}
              >
                {ch}
              </button>
            )
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-taranis-muted">Línea:</span>
          {(["Todos", "ErgoPro", "SmartDesk", "Silence", "General"] as const).map((prod) => (
            <button
              key={prod}
              type="button"
              onClick={() => setProductFilter(prod)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                productFilter === prod
                  ? "border border-taranis-oak bg-taranis-oak/20 text-taranis-oak"
                  : "bg-taranis-bg text-taranis-muted hover:text-taranis-ink"
              }`}
            >
              {prod}
            </button>
          ))}
        </div>
      </div>

      {/* Layout maestro-detalle: lista de 12 publicaciones + simulador y compuerta HITL */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Lista del calendario */}
        <div className="space-y-2 lg:col-span-5">
          {filteredPieces.length === 0 ? (
            <div className="rounded-xl border border-taranis-border bg-taranis-surface p-6 text-center text-sm text-taranis-muted">
              No hay publicaciones que coincidan con ese filtro combinado.
            </div>
          ) : (
            filteredPieces.map((piece) => {
              const selected = piece.id === activePiece.id;
              const approved = Boolean(approvedIds[piece.id]);
              const hasValidationFlag =
                piece.generatedOutput.datosAValidar !== "Ninguno.";

              return (
                <button
                  key={piece.id}
                  type="button"
                  onClick={() => setSelectedId(piece.id)}
                  className={`w-full rounded-xl border p-4 text-left transition ${
                    selected
                      ? "border-taranis-oak bg-taranis-elevated"
                      : "border-taranis-border bg-taranis-surface hover:border-taranis-oak/40"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-taranis-oak">
                      <Calendar className="h-3.5 w-3.5" />
                      {piece.dateLabel}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {hasValidationFlag && !approved && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/15 px-2 py-0.5 text-[11px] font-medium text-amber-300">
                          <AlertTriangle className="h-3 w-3" />
                          Revisar
                        </span>
                      )}
                      {approved ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-400">
                          <CheckCircle2 className="h-3 w-3" />
                          Aprobada
                        </span>
                      ) : (
                        <span className="rounded-md bg-taranis-bg px-2 py-0.5 text-[11px] text-taranis-muted">
                          Borrador IA
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="mt-1.5 text-sm font-semibold text-taranis-ink">
                    {piece.topic}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-taranis-muted">
                    <span className="rounded bg-taranis-bg px-2 py-0.5">
                      {piece.formatLabel}
                    </span>
                    <span className="rounded bg-taranis-bg px-2 py-0.5">
                      Línea: {piece.product}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Detalle de la pieza + Compuerta HITL */}
        <div className="space-y-5 lg:col-span-7">
          <div className="rounded-2xl border border-taranis-border bg-taranis-surface p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-taranis-border pb-4">
              <div>
                <span className="text-xs font-medium text-taranis-oak">
                  {activePiece.dateLabel} · {activePiece.formatLabel}
                </span>
                <h3 className="mt-1 font-display text-xl font-semibold text-taranis-ink">
                  {activePiece.topic}
                </h3>
                <p className="mt-1 text-xs text-taranis-muted">
                  <strong>Brief del calendario:</strong> {activePiece.brief}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                  isApproved
                    ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
                    : "border border-amber-500/30 bg-amber-500/10 text-amber-300"
                }`}
              >
                {isApproved ? (
                  <>
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Apta para Publicar
                  </>
                ) : (
                  <>
                    <Lock className="h-3.5 w-3.5" />
                    Pendiente Revisión HITL
                  </>
                )}
              </span>
            </div>

            {/* Formato de salida obligatorio CU1 */}
            <div className="space-y-3 text-sm">
              <div className="grid gap-3 sm:grid-cols-2">
                <InfoField label="CANAL" value={activePiece.generatedOutput.canal} />
                <InfoField label="PÚBLICO" value={activePiece.generatedOutput.publico} />
              </div>

              {activePiece.generatedOutput.slides && (
                <div className="rounded-xl border border-taranis-border bg-taranis-bg/60 p-4 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-taranis-oak">
                    Láminas del Carrusel (6 slides)
                  </p>
                  <ul className="space-y-1.5 text-xs text-taranis-ink">
                    {activePiece.generatedOutput.slides.map((slide) => (
                      <li
                        key={slide}
                        className="rounded-lg border border-taranis-border/70 bg-taranis-surface px-3 py-2"
                      >
                        {slide}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-xl border border-taranis-border bg-taranis-bg/60 p-4 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-taranis-oak">
                  {activePiece.generatedOutput.slides
                    ? "PIEZA (Texto de acompañamiento / Caption)"
                    : "PIEZA (Copy / Guion)"}
                </p>
                <div className="whitespace-pre-line text-sm leading-relaxed text-taranis-ink">
                  <HighlightedTags text={activePiece.generatedOutput.pieza} />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <InfoField label="HASHTAGS" value={activePiece.generatedOutput.hashtags} />
                <InfoField
                  label="TEXTO ALTERNATIVO (ALT)"
                  value={activePiece.generatedOutput.textoAlternativo}
                />
              </div>

              <div
                className={`rounded-xl border p-4 ${
                  activePiece.generatedOutput.datosAValidar === "Ninguno."
                    ? "border-taranis-border bg-taranis-bg/40"
                    : "border-amber-500/40 bg-amber-500/10"
                }`}
              >
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  DATOS A VALIDAR
                </p>
                <p className="mt-1 text-xs leading-relaxed text-taranis-ink">
                  <HighlightedTags text={activePiece.generatedOutput.datosAValidar} />
                </p>
              </div>

              <div className="rounded-xl border border-taranis-border bg-taranis-elevated px-4 py-3 text-xs text-taranis-muted">
                <strong className="text-taranis-ink">NOTA HITL:</strong>{" "}
                {activePiece.generatedOutput.notaHitl}
              </div>
            </div>
          </div>

          {/* Compuerta HITL interactiva real */}
          <div className="rounded-2xl border border-taranis-oak/40 bg-taranis-surface p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h4 className="font-display text-base font-semibold text-taranis-ink">
                  Compuerta de Aprobación Humana (Checklist HITL)
                </h4>
                <p className="text-xs text-taranis-muted">
                  Marca los 4 controles obligatorios para habilitar la aprobación y exportación final.
                </p>
              </div>
              <span className="rounded-md bg-taranis-bg px-2.5 py-1 text-xs font-semibold text-taranis-oak">
                {completedCount} / {HITL_CHECKLIST_ITEMS.length}
              </span>
            </div>

            <div className="space-y-2.5">
              {HITL_CHECKLIST_ITEMS.map((item) => {
                const checked = Boolean(currentChecks[item.id]);
                return (
                  <label
                    key={item.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition ${
                      checked
                        ? "border-emerald-500/40 bg-emerald-500/10"
                        : "border-taranis-border bg-taranis-bg/50 hover:border-taranis-oak/50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCheck(activePiece.id, item.id)}
                      className="mt-0.5 h-4 w-4 rounded border-taranis-border accent-emerald-500"
                    />
                    <div className="space-y-0.5">
                      <span className="block text-xs font-semibold text-taranis-ink">
                        {item.title}
                      </span>
                      <span className="block text-xs text-taranis-muted">
                        {item.description}
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                disabled={!allChecksPassed}
                onClick={() => handleApprovePiece(activePiece.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                  allChecksPassed
                    ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                    : "cursor-not-allowed border border-taranis-border bg-taranis-bg text-taranis-muted"
                }`}
              >
                {allChecksPassed ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  <Lock className="h-4 w-4" />
                )}
                {isApproved ? "Pieza Aprobada para Publicar" : "Aprobar Pieza (HITL Completo)"}
              </button>

              <button
                type="button"
                disabled={!isApproved}
                onClick={() => handleCopyText(`export-${activePiece.id}`, buildFullOutputText())}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium transition ${
                  isApproved
                    ? "border border-taranis-oak bg-taranis-oak/15 text-taranis-oak hover:bg-taranis-oak/25"
                    : "cursor-not-allowed border border-taranis-border bg-taranis-bg text-taranis-muted opacity-60"
                }`}
              >
                {copiedId === `export-${activePiece.id}` ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    Pieza Aprobada Copiada
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copiar Pieza Aprobada
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-taranis-border bg-taranis-bg/60 p-3.5">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-taranis-oak">
        {label}
      </p>
      <p className="mt-1 text-xs leading-relaxed text-taranis-ink">{value}</p>
    </div>
  );
}

export function HighlightedTags({ text }: { text: string }) {
  const parts = text.split(/(\[VERIFICAR[^\]]*\]|\[PENDIENTE DE VERIFICACIÓN\])/g);
  return (
    <>
      {parts.map((part, idx) =>
        part.startsWith("[VERIFICAR") || part === "[PENDIENTE DE VERIFICACIÓN]" ? (
          <span
            key={idx}
            className="mx-0.5 inline-block rounded bg-amber-500/20 px-1.5 py-0.5 font-semibold text-amber-300"
          >
            {part}
          </span>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  );
}
