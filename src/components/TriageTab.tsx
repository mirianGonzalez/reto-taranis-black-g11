"use client";

import React, { useState } from "react";
import {
  MessageSquare,
  ShieldAlert,
  Clock,
  Send,
  CheckCircle2,
  UserCheck,
  AlertTriangle,
} from "lucide-react";
import { TRIAGE_SCENARIOS, TriageScenario } from "@/data/taranisData";
import { HighlightedTags } from "./CopilotCalendarTab";

interface CustomTriageResult {
  intent: string;
  priority: string;
  score: number;
  hasPiiAlert: boolean;
  piiDetails?: string;
  targetSla: string;
  recommendedAction: string;
  draftReply: string;
}

function classifyOfflineMessage(text: string): CustomTriageResult {
  const lower = text.toLowerCase();
  const hasEmail = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text);
  const hasPhone = /(?:\+?\d[\d\s\-().]{7,}\d)/.test(text);
  const hasPiiAlert = hasEmail || hasPhone;

  const isB2b =
    /\b(empresa|oficina|pisos|flota|corporativ|presupuesto|cotizaci[oó]n|sillas|cabinas|rr\.?\s?hh|facilities)\b/i.test(
      lower
    ) || /\b(\d{2,})\b/.test(lower);
  const isRegulatory =
    /\b(nr-?17|abergo|iso\s?23351|certificaci[oó]n|auditor[ií]a|norma|ergon[oó]mic)\b/i.test(lower);
  const isWarrantyOrD2c =
    /\b(garant[ií]a|env[ií]o|home office|casa|cuotas|precio|stock)\b/i.test(lower);

  let intent = "Consulta General / Soporte";
  let priority = "Media (Respuesta Rápida)";
  let score = 65;
  let targetSla = "< 15 min";
  let recommendedAction =
    "Responder con tono empático y sobrio, evitando prometer stock o precios no verificados.";
  let draftReply =
    "Hola, gracias por escribir a Taranis Black. Con gusto revisamos tu consulta para orientarte según lo que necesite tu espacio. ¿Nos cuentas un poco más sobre tu requerimiento (sin compartir datos personales sensibles por este medio)?";

  if (isRegulatory) {
    intent = "Consulta Técnica / Normativa (NR-17 / ISO)";
    priority = "Revisión Legal / Técnica";
    score = 88;
    recommendedAction =
      "BLOQUEO HITL: No afirmar cumplimiento automático de NR-17 / ISO. Escalar al Especialista en Ergonomía.";
    draftReply =
      "Gracias por tu consulta técnica. El cumplimiento normativo (como NR-17) depende del conjunto puesto-tarea-entorno y requiere evaluación técnica. Derivamos tu pedido a nuestro especialista para enviarte la documentación oficial [VERIFICAR adjuntos vigentes].";
  } else if (isB2b) {
    intent = "Lead Corporativo B2B (> USD 10.000 estimado)";
    priority = "Alta (Derivación Comercial)";
    score = 93;
    targetSla = "< 15 min (Derivación inmediata)";
    recommendedAction =
      "Derivar a Ejecutivo Comercial B2B (cierre humano obligatorio para cotizaciones > USD 10.000) y solicitar consentimiento LGPD / Ley 25.326 antes de registrar en CRM.";
    draftReply =
      "Hola, muchas gracias por contactarnos. Podemos preparar una evaluación y propuesta corporativa acorde a la cantidad de puestos de tu equipo. Antes de derivar tu solicitud a un ejecutivo B2B y registrarla en nuestro CRM, ¿nos confirmas tu consentimiento expreso para contactarte?";
  } else if (isWarrantyOrD2c) {
    intent = "Consulta D2C / Garantía y Envíos";
    priority = "Media (Respuesta Rápida)";
    score = 76;
    recommendedAction =
      "Informar rango general de garantías (3–5 años según catálogo oficial) y verificar cobertura del modelo antes de enviar.";
    draftReply =
      "Hola, gracias por escribirnos. Nuestros productos cuentan con garantías de 3 a 5 años según la línea [VERIFICAR modelo específico en catálogo oficial]. Cuéntanos qué línea te interesa (ErgoPro, SmartDesk o Silence) y tu zona aproximada para orientarte.";
  }

  if (hasPiiAlert) {
    recommendedAction =
      "ALERTA LGPD / LEY 25.326: Se detectaron datos personales (teléfono o correo). Anonimizar historial antes de analítica y exigir consentimiento explícito antes de CRM. " +
      recommendedAction;
  }

  return {
    intent,
    priority,
    score,
    hasPiiAlert,
    piiDetails: hasPiiAlert
      ? `Detectado: ${[hasEmail && "correo electrónico", hasPhone && "teléfono"].filter(Boolean).join(" y ")}.`
      : undefined,
    targetSla,
    recommendedAction,
    draftReply,
  };
}

export function TriageTab() {
  const [selectedId, setSelectedId] = useState<string>(TRIAGE_SCENARIOS[0].id);
  const [approvedReplyIds, setApprovedReplyIds] = useState<Record<string, boolean>>({});
  const [consentChecked, setConsentChecked] = useState<Record<string, boolean>>({});
  const [customInput, setCustomInput] = useState<string>("");
  const [customResult, setCustomResult] = useState<CustomTriageResult | null>(null);

  const activeScenario: TriageScenario =
    TRIAGE_SCENARIOS.find((s) => s.id === selectedId) ?? TRIAGE_SCENARIOS[0];

  const needsConsent = activeScenario.classification.requiresConsentBeforeCrm;
  const hasConsent = !needsConsent || Boolean(consentChecked[activeScenario.id]);

  function handleTestCustomMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!customInput.trim()) return;
    setCustomResult(classifyOfflineMessage(customInput.trim()));
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-taranis-border bg-taranis-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-taranis-oak">
              <MessageSquare className="h-3.5 w-3.5" />
              <span>Caso de Uso 3 (CU3) · IA Híbrida (NLP + Scoring + LLM) + LGPD</span>
            </div>
            <h2 className="mt-1 font-display text-xl font-semibold text-taranis-ink">
              Triaje Inteligente en Redes Sociales (Meta SLA &lt; 15 minutos)
            </h2>
            <p className="mt-1 text-xs text-taranis-muted">
              Clasifica intención comercial, prioriza leads B2B (&gt; USD 10.000), bloquea afirmaciones normativas sin respaldo y detecta datos personales antes de tocar el CRM.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-400">
            <Clock className="h-4 w-4" />
            De &gt; 24 h a &lt; 15 min
          </div>
        </div>
      </section>

      {/* Bandeja de entrada simulada */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-5">
          {TRIAGE_SCENARIOS.map((sc) => {
            const active = sc.id === activeScenario.id;
            const sent = Boolean(approvedReplyIds[sc.id]);
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => setSelectedId(sc.id)}
                className={`w-full rounded-xl border p-4 text-left transition ${
                  active
                    ? "border-taranis-oak bg-taranis-elevated"
                    : "border-taranis-border bg-taranis-surface hover:border-taranis-oak/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-taranis-oak">{sc.platform}</span>
                  <span className="text-taranis-muted">{sc.receivedAgo}</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-taranis-ink">
                  {sc.senderHandle}
                </p>
                <p className="mt-1 text-xs text-taranis-muted line-clamp-2">
                  &ldquo;{sc.incomingMessage}&rdquo;
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px]">
                  <span className="rounded bg-taranis-bg px-2 py-0.5 text-taranis-ink">
                    Score: {sc.classification.score}/100
                  </span>
                  {sc.classification.hasPiiAlert && (
                    <span className="inline-flex items-center gap-1 rounded bg-red-500/15 px-2 py-0.5 font-medium text-red-300">
                      <ShieldAlert className="h-3 w-3" />
                      Alerta LGPD / PII
                    </span>
                  )}
                  {sent && (
                    <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2 py-0.5 font-medium text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" />
                      Aprobado
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Análisis y borrador de respuesta HITL */}
        <div className="rounded-2xl border border-taranis-border bg-taranis-surface p-6 lg:col-span-7 space-y-5">
          <div className="border-b border-taranis-border pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-taranis-oak">
                {activeScenario.platform} · {activeScenario.senderHandle}
              </span>
              <span className="rounded-full bg-taranis-bg px-3 py-1 text-xs font-medium text-taranis-ink">
                Scoring predictivo: {activeScenario.classification.score}/100
              </span>
            </div>
            <blockquote className="mt-3 rounded-xl border border-taranis-border bg-taranis-bg p-4 text-sm italic leading-relaxed text-taranis-ink">
              &ldquo;{activeScenario.incomingMessage}&rdquo;
            </blockquote>
          </div>

          {activeScenario.classification.hasPiiAlert && (
            <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-xs text-red-200 space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-red-300">
                <ShieldAlert className="h-4 w-4" />
                Mitigación Obligatoria LGPD (Brasil) / Ley 25.326 (Argentina)
              </div>
              <p>{activeScenario.classification.piiDetails}</p>
              <p className="text-red-300/90">
                El sistema anonimiza automáticamente el chat antes de la analítica y bloquea el alta en CRM hasta contar con consentimiento explícito.
              </p>
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-taranis-border bg-taranis-bg/60 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-taranis-oak">
                Intención Clasificada (NLP)
              </p>
              <p className="mt-1 text-xs font-medium text-taranis-ink">
                {activeScenario.classification.intent}
              </p>
            </div>
            <div className="rounded-xl border border-taranis-border bg-taranis-bg/60 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-taranis-oak">
                Prioridad &amp; SLA Objetivo
              </p>
              <p className="mt-1 text-xs font-medium text-taranis-ink">
                {activeScenario.classification.priority} · {activeScenario.classification.targetSla}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-100">
            <p className="flex items-center gap-1.5 font-semibold text-amber-300">
              <AlertTriangle className="h-3.5 w-3.5" />
              Acción de Enrutamiento Recomendada
            </p>
            <p className="mt-1 leading-relaxed">
              {activeScenario.classification.recommendedAction}
            </p>
          </div>

          <div className="rounded-xl border border-taranis-border bg-taranis-bg/60 p-4 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-taranis-oak">
              Borrador de Respuesta Empática (Sujeto a Revisión HITL)
            </p>
            <p className="text-sm leading-relaxed text-taranis-ink">
              <HighlightedTags text={activeScenario.classification.draftReply} />
            </p>
          </div>

          {needsConsent && (
            <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-taranis-border bg-taranis-bg p-3.5 text-xs">
              <input
                type="checkbox"
                checked={Boolean(consentChecked[activeScenario.id])}
                onChange={() =>
                  setConsentChecked((prev) => ({
                    ...prev,
                    [activeScenario.id]: !prev[activeScenario.id],
                  }))
                }
                className="mt-0.5 h-4 w-4 accent-emerald-500"
              />
              <span className="text-taranis-muted">
                Confirmo que se solicitará <strong className="text-taranis-ink">consentimiento explícito</strong> del contacto antes de registrar sus datos en el CRM comercial (LGPD / Ley 25.326).
              </span>
            </label>
          )}

          <button
            type="button"
            disabled={!hasConsent}
            onClick={() =>
              setApprovedReplyIds((prev) => ({ ...prev, [activeScenario.id]: true }))
            }
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
              hasConsent
                ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                : "cursor-not-allowed border border-taranis-border bg-taranis-bg text-taranis-muted"
            }`}
          >
            <UserCheck className="h-4 w-4" />
            {approvedReplyIds[activeScenario.id]
              ? "Respuesta Aprobada y Derivada (HITL)"
              : "Aprobar Respuesta y Ejecutar Acción"}
          </button>
        </div>
      </div>

      {/* Probador offline instantáneo de cualquier mensaje */}
      <section className="rounded-2xl border border-taranis-border bg-taranis-surface p-6 space-y-4">
        <div>
          <h3 className="font-display text-base font-semibold text-taranis-ink">
            Prueba Rápida Offline (Simulador de Reglas + Detección de Datos Personales)
          </h3>
          <p className="text-xs text-taranis-muted">
            Escribe cualquier mensaje entrante (por ejemplo, incluyendo un teléfono o consulta sobre NR-17 o 40 sillas ErgoPro) para probar el triaje sin conexión a internet ni API keys.
          </p>
        </div>

        <form onSubmit={handleTestCustomMessage} className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            placeholder="Ej: Hola, necesitamos 30 sillas ErgoPro para nuestra oficina. Mi mail es ana@empresa.com"
            className="flex-1 rounded-xl border border-taranis-border bg-taranis-bg px-4 py-2.5 text-sm text-taranis-ink placeholder:text-taranis-muted/60 focus:border-taranis-oak focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-taranis-oak px-5 py-2.5 text-xs font-semibold text-taranis-bg transition hover:bg-taranis-oak/90"
          >
            <Send className="h-3.5 w-3.5" />
            Clasificar Mensaje
          </button>
        </form>

        {customResult && (
          <div className="rounded-xl border border-taranis-oak/30 bg-taranis-bg p-4 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-taranis-oak">
                {customResult.intent} · {customResult.priority}
              </span>
              <span className="rounded bg-taranis-surface px-2.5 py-0.5 text-taranis-ink">
                Score: {customResult.score}/100 · SLA: {customResult.targetSla}
              </span>
            </div>
            {customResult.hasPiiAlert && (
              <p className="rounded-lg border border-red-500/40 bg-red-500/10 p-2.5 font-medium text-red-300">
                {customResult.piiDetails} Se exige anonimización y consentimiento LGPD / Ley 25.326.
              </p>
            )}
            <p className="text-taranis-muted">
              <strong className="text-taranis-ink">Acción:</strong> {customResult.recommendedAction}
            </p>
            <div className="rounded-lg border border-taranis-border bg-taranis-surface p-3 text-taranis-ink">
              <strong className="block text-[11px] uppercase tracking-wider text-taranis-oak">
                Borrador sugerido:
              </strong>
              <p className="mt-1">
                <HighlightedTags text={customResult.draftReply} />
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
