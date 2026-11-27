"use client";

import React, { useState } from "react";
import {
  TrendingUp,
  Clock,
  Users,
  DollarSign,
  Layers,
  Target,
  ArrowUpRight,
} from "lucide-react";
import {
  AI_CANVAS_DIMENSIONS,
  COMPANY_METRICS,
  EFFORT_IMPACT_MATRIX,
} from "@/data/taranisData";

export function OverviewRoiTab() {
  const [hourlyRate, setHourlyRate] = useState<number>(30);
  const [b2bDealsPerQuarter, setB2bDealsPerQuarter] = useState<number>(1);
  const [b2bMarginContribution, setB2bMarginContribution] = useState<number>(2500);

  const monthlyDirectSavings = COMPANY_METRICS.monthlyHoursSaved * hourlyRate;
  const quarterlySavings = monthlyDirectSavings * 3;
  const quarterlyB2bValue = b2bDealsPerQuarter * b2bMarginContribution;
  const totalQuarterlyBenefit = quarterlySavings + quarterlyB2bValue;
  const roiPercentage = Math.round(
    ((totalQuarterlyBenefit - COMPANY_METRICS.quarterlyPilotInvestment) /
      COMPANY_METRICS.quarterlyPilotInvestment) *
      100
  );

  return (
    <div className="space-y-8">
      {/* Encabezado ejecutivo */}
      <section className="relative overflow-hidden rounded-2xl border border-taranis-border bg-taranis-surface p-6 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-taranis-oak/40 bg-taranis-oak/10 px-3 py-1 text-xs font-medium text-taranis-oak">
              <span>Challenge ONE G11 · AI for Business</span>
              <span>•</span>
              <span>Simulador Estratégico Offline</span>
            </div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-taranis-ink sm:text-3xl">
              Escalar marketing multicanal en {COMPANY_METRICS.companyName} sin perder rigor técnico ni identidad
            </h2>
            <p className="text-sm leading-relaxed text-taranis-muted sm:text-base">
              Con un crecimiento anual del <strong className="text-taranis-ink">{COMPANY_METRICS.annualGrowth}</strong> ({COMPANY_METRICS.revenue} de facturación) y un equipo de{" "}
              <strong className="text-taranis-ink">{COMPANY_METRICS.marketingTeamSize} especialistas</strong>, esta arquitectura integra IA generativa verbal (CU1), dirección visual in-house (CU2) y triaje en redes (CU3) bajo supervisión{" "}
              <strong className="text-taranis-ink">Human-in-the-Loop (HITL)</strong>.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            <MetricCard
              icon={<Clock className="h-4 w-4 text-taranis-oak" />}
              value={`${COMPANY_METRICS.monthlyHoursSaved} h/mes`}
              label={`Ahorro total (~${COMPANY_METRICS.fteEquivalent})`}
            />
            <MetricCard
              icon={<TrendingUp className="h-4 w-4 text-emerald-400" />}
              value={COMPANY_METRICS.projectedRoi90Days}
              label="ROI proyectado a 90 días"
            />
            <MetricCard
              icon={<Users className="h-4 w-4 text-taranis-oak" />}
              value={COMPANY_METRICS.targetSla}
              label={`Respuesta redes (antes ${COMPANY_METRICS.previousSla})`}
            />
            <MetricCard
              icon={<DollarSign className="h-4 w-4 text-emerald-400" />}
              value={`USD ${COMPANY_METRICS.quarterlyPilotInvestment.toLocaleString("es-AR")}`}
              label={`Piloto 90d (USD ${COMPANY_METRICS.monthlyPilotInvestment}/mes)`}
            />
          </div>
        </div>
      </section>

      {/* Desglose de ahorro y Calculadora interactiva */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-taranis-border bg-taranis-surface p-6 lg:col-span-5 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-taranis-ink">
              Ahorro Operativo por Caso de Uso
            </h3>
            <span className="rounded-md bg-taranis-elevated px-2.5 py-1 text-xs font-medium text-taranis-oak">
              128 h/mes
            </span>
          </div>

          <div className="space-y-4">
            {COMPANY_METRICS.hoursBreakdown.map((item) => {
              const pct = Math.round((item.hours / COMPANY_METRICS.monthlyHoursSaved) * 100);
              return (
                <div key={item.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-taranis-ink">{item.label}</span>
                    <span className="text-taranis-oak font-semibold">{item.hours} h/mes</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-taranis-bg">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-taranis-oakDark to-taranis-oak"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-xs text-taranis-muted">{item.impact}</p>
                </div>
              );
            })}
          </div>

          <div className="rounded-xl border border-taranis-border bg-taranis-bg/60 p-4 text-xs leading-relaxed text-taranis-muted">
            <strong className="text-taranis-ink">Gestión del Cambio (4 acciones):</strong> Narrativa{" "}
            <em>&ldquo;Copiloto, no reemplazo&rdquo;</em>, Champions internos por activo, talleres prácticos de 90 min (Semanas 1–2) y medición visible de quick wins.
          </div>
        </div>

        {/* Simulador interactivo de ROI */}
        <div className="rounded-2xl border border-taranis-border bg-taranis-surface p-6 lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-semibold text-taranis-ink">
                Calculadora Interactiva de ROI (90 días)
              </h3>
              <p className="text-xs text-taranis-muted">
                Ajusta el costo/hora del equipo y el impacto comercial B2B sobre la inversión piloto de USD 2.190.
              </p>
            </div>
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
              ROI simulado: {roiPercentage}%
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-taranis-border bg-taranis-bg/60 p-4">
              <label className="block text-xs font-medium text-taranis-muted">
                Costo promedio / hora (USD)
              </label>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-lg font-semibold text-taranis-ink">USD {hourlyRate}</span>
              </div>
              <input
                type="range"
                min={15}
                max={60}
                step={5}
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="mt-3 w-full accent-[#C8A27A]"
              />
            </div>

            <div className="rounded-xl border border-taranis-border bg-taranis-bg/60 p-4">
              <label className="block text-xs font-medium text-taranis-muted">
                Cierres B2B adicionales (90d)
              </label>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-lg font-semibold text-taranis-ink">{b2bDealsPerQuarter} leads</span>
              </div>
              <input
                type="range"
                min={0}
                max={5}
                step={1}
                value={b2bDealsPerQuarter}
                onChange={(e) => setB2bDealsPerQuarter(Number(e.target.value))}
                className="mt-3 w-full accent-[#C8A27A]"
              />
            </div>

            <div className="rounded-xl border border-taranis-border bg-taranis-bg/60 p-4">
              <label className="block text-xs font-medium text-taranis-muted">
                Margen neto / cierre B2B
              </label>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-lg font-semibold text-taranis-ink">
                  USD {b2bMarginContribution.toLocaleString("es-AR")}
                </span>
              </div>
              <input
                type="range"
                min={1000}
                max={5000}
                step={500}
                value={b2bMarginContribution}
                onChange={(e) => setB2bMarginContribution(Number(e.target.value))}
                className="mt-3 w-full accent-[#C8A27A]"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-taranis-border bg-taranis-elevated p-4">
              <p className="text-xs text-taranis-muted">Ahorro operativo mensual</p>
              <p className="mt-1 text-xl font-semibold text-taranis-ink">
                USD {monthlyDirectSavings.toLocaleString("es-AR")}
              </p>
            </div>
            <div className="rounded-xl border border-taranis-border bg-taranis-elevated p-4">
              <p className="text-xs text-taranis-muted">Beneficio total 90 días</p>
              <p className="mt-1 text-xl font-semibold text-taranis-oak">
                USD {totalQuarterlyBenefit.toLocaleString("es-AR")}
              </p>
            </div>
            <div className="rounded-xl border border-taranis-border bg-taranis-elevated p-4">
              <p className="text-xs text-taranis-muted">Inversión piloto 90 días</p>
              <p className="mt-1 text-xl font-semibold text-taranis-ink">
                USD {COMPANY_METRICS.quarterlyPilotInvestment.toLocaleString("es-AR")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Matriz Esfuerzo vs Impacto */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Target className="h-5 w-5 text-taranis-oak" />
          <h3 className="font-display text-lg font-semibold text-taranis-ink">
            Matriz Esfuerzo × Impacto y Hoja de Ruta
          </h3>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {EFFORT_IMPACT_MATRIX.map((row) => (
            <div
              key={row.useCase}
              className="flex flex-col justify-between rounded-2xl border border-taranis-border bg-taranis-surface p-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-md bg-taranis-oak/15 px-2.5 py-1 font-medium text-taranis-oak">
                    {row.priority}
                  </span>
                  <span className="text-taranis-muted">{row.timeframe}</span>
                </div>
                <h4 className="font-display text-base font-semibold text-taranis-ink">
                  {row.useCase}
                </h4>
                <p className="text-sm leading-relaxed text-taranis-muted">{row.summary}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-taranis-border pt-3 text-xs">
                <span className="text-taranis-muted">{row.effort}</span>
                <span className="inline-flex items-center gap-1 font-medium text-emerald-400">
                  {row.impact}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Canvas 8 Dimensiones */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-taranis-oak" />
          <h3 className="font-display text-lg font-semibold text-taranis-ink">
            AI Canvas Estratégico (8 Dimensiones)
          </h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AI_CANVAS_DIMENSIONS.map((dim) => (
            <div
              key={dim.step}
              className="rounded-xl border border-taranis-border bg-taranis-surface p-4 space-y-2"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-taranis-elevated text-xs font-semibold text-taranis-oak">
                  {dim.step}
                </span>
                <h4 className="text-sm font-semibold text-taranis-ink">{dim.title}</h4>
              </div>
              <p className="text-xs leading-relaxed text-taranis-muted">{dim.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function MetricCard({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-xl border border-taranis-border bg-taranis-bg/70 p-4">
      <div className="flex items-center justify-between">{icon}</div>
      <p className="mt-2 font-display text-xl font-semibold text-taranis-ink">{value}</p>
      <p className="mt-0.5 text-xs text-taranis-muted">{label}</p>
    </div>
  );
}
