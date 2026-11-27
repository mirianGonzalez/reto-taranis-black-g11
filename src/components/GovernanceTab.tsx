"use client";

import React from "react";
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Users,
  ClipboardCheck,
  ArrowRight,
  Lock,
} from "lucide-react";
import { GOVERNANCE_DATA } from "@/data/taranisData";

export function GovernanceTab() {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-taranis-border bg-taranis-surface p-6">
        <div className="flex items-center gap-2 text-xs font-medium text-taranis-oak">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Marco Normativo y Ético · Taranis Black</span>
        </div>
        <h2 className="mt-1 font-display text-xl font-semibold text-taranis-ink">
          Gobernanza de IA, Privacidad (LGPD / Ley 25.326) y Protocolo HITL
        </h2>
        <p className="mt-1 text-xs text-taranis-muted">
          Ningún contenido técnico, clínico o visual se publica de forma autónoma: toda salida pasa por validación humana, técnico-normativa y de protección de datos.
        </p>

        {/* Flujo HITL de 5 pasos */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {GOVERNANCE_DATA.hitlSteps.map((step, idx) => (
            <React.Fragment key={step}>
              <div className="rounded-xl border border-taranis-border bg-taranis-bg px-3.5 py-2 text-xs font-medium text-taranis-ink">
                {step}
              </div>
              {idx < GOVERNANCE_DATA.hitlSteps.length - 1 && (
                <ArrowRight className="h-4 w-4 text-taranis-oak" />
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* Permitido vs Prohibido */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-emerald-500/30 bg-taranis-surface p-6 space-y-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            <h3 className="font-display text-base font-semibold text-taranis-ink">
              Qué se permite
            </h3>
          </div>
          <ul className="space-y-3 text-sm text-taranis-muted">
            {GOVERNANCE_DATA.permitted.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-taranis-border bg-taranis-bg/60 p-3 text-xs leading-relaxed"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-red-500/30 bg-taranis-surface p-6 space-y-4">
          <div className="flex items-center gap-2">
            <XCircle className="h-5 w-5 text-red-400" />
            <h3 className="font-display text-base font-semibold text-taranis-ink">
              Qué se prohíbe estrictamente
            </h3>
          </div>
          <ul className="space-y-3 text-sm text-taranis-muted">
            {GOVERNANCE_DATA.prohibited.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-taranis-border bg-taranis-bg/60 p-3 text-xs leading-relaxed"
              >
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Riesgos LGPD y Alucinaciones */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-taranis-border bg-taranis-surface p-6 space-y-3">
          <div className="flex items-center gap-2 text-taranis-oak">
            <Lock className="h-4 w-4" />
            <h3 className="font-display text-base font-semibold text-taranis-ink">
              Cumplimiento Legal (LGPD Brasil &amp; Ley 25.326 Argentina)
            </h3>
          </div>
          <p className="text-xs leading-relaxed text-taranis-muted">
            Mitigación obligatoria contra vulneraciones de finalidad, minimización y consentimiento al procesar mensajes directos y leads:
          </p>
          <ul className="list-disc space-y-1.5 pl-4 text-xs text-taranis-ink">
            <li>Modo <strong>Zero Data Retention</strong> (sin entrenamiento con datos de usuarios).</li>
            <li>Anonimización automática de chats antes de cualquier análisis externo.</li>
            <li>Consentimiento explícito previo a registrar correos o teléfonos en CRM.</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-taranis-border bg-taranis-surface p-6 space-y-3">
          <div className="flex items-center gap-2 text-taranis-oak">
            <ClipboardCheck className="h-4 w-4" />
            <h3 className="font-display text-base font-semibold text-taranis-ink">
              Mitigación de Alucinaciones Técnicas &amp; Sesgos
            </h3>
          </div>
          <p className="text-xs leading-relaxed text-taranis-muted">
            Control sobre especificaciones de la norma NR-17, dimensiones o pesos de ErgoPro y representación visual:
          </p>
          <ul className="list-disc space-y-1.5 pl-4 text-xs text-taranis-ink">
            <li>Etiquetas obligatorias <code>[VERIFICAR]</code> ante ausencia de respaldo oficial.</li>
            <li>Directivas explícitas de diversidad e inclusión en los prompts visuales.</li>
            <li>Prohibición de atribuir certificaciones ABERGO o ISO 23351-1 sin ficha aprobada.</li>
          </ul>
        </div>
      </div>

      {/* Comité y Frecuencia de Auditorías */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-taranis-border bg-taranis-surface p-6 lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-taranis-oak" />
            <h3 className="font-display text-base font-semibold text-taranis-ink">
              Comité Multidisciplinario de Gobernanza
            </h3>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {GOVERNANCE_DATA.committee.map((member) => (
              <div
                key={member.role}
                className="rounded-xl border border-taranis-border bg-taranis-bg/60 p-3.5"
              >
                <p className="text-xs font-semibold text-taranis-oak">{member.role}</p>
                <p className="mt-1 text-xs text-taranis-muted">{member.responsibility}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-taranis-border bg-taranis-surface p-6 lg:col-span-5 space-y-4">
          <h3 className="font-display text-base font-semibold text-taranis-ink">
            Frecuencia de Auditorías
          </h3>
          <div className="space-y-3">
            {GOVERNANCE_DATA.audits.map((audit) => (
              <div
                key={audit.cadence}
                className="rounded-xl border border-taranis-border bg-taranis-bg/60 p-4"
              >
                <p className="text-xs font-semibold text-taranis-oak">{audit.cadence}</p>
                <p className="mt-1 text-xs leading-relaxed text-taranis-muted">
                  {audit.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
