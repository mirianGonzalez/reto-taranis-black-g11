"use client";

import React, { useState } from "react";
import {
  BarChart3,
  CalendarCheck,
  Image as ImageIcon,
  MessageSquare,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { OverviewRoiTab } from "@/components/OverviewRoiTab";
import { CopilotCalendarTab } from "@/components/CopilotCalendarTab";
import { VisualStudioTab } from "@/components/VisualStudioTab";
import { TriageTab } from "@/components/TriageTab";
import { GovernanceTab } from "@/components/GovernanceTab";
import { LiveAiTab } from "@/components/LiveAiTab";

type TabId = "overview" | "copilot" | "visual" | "triage" | "governance" | "live-ai";

const TABS: { id: TabId; label: string; icon: React.ReactNode; badge?: string }[] = [
  { id: "overview", label: "Resumen & ROI", icon: <BarChart3 className="h-4 w-4" /> },
  {
    id: "copilot",
    label: "Calendario & HITL (12)",
    icon: <CalendarCheck className="h-4 w-4" />,
  },
  { id: "visual", label: "Estudio Visual", icon: <ImageIcon className="h-4 w-4" /> },
  { id: "triage", label: "Triaje Redes", icon: <MessageSquare className="h-4 w-4" /> },
  { id: "governance", label: "Gobernanza", icon: <ShieldCheck className="h-4 w-4" /> },
  {
    id: "live-ai",
    label: "Probar con IA en vivo",
    icon: <Sparkles className="h-4 w-4" />,
    badge: "Opcional",
  },
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  return (
    <div className="min-h-screen flex flex-col bg-taranis-bg">
      {/* Cabecera fija con marca y navegación */}
      <header className="sticky top-0 z-30 border-b border-taranis-border bg-taranis-bg/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-taranis-oak/40 bg-taranis-surface font-display text-sm font-bold tracking-wider text-taranis-oak">
                TB
              </div>
              <div>
                <h1 className="font-display text-base font-semibold tracking-tight text-taranis-ink sm:text-lg">
                  Taranis Black · IA para Marketing y Contenidos
                </h1>
                <p className="text-xs text-taranis-muted">
                  Challenge ONE G11 (Ruta 2) · Simulador Offline + Copiloto HITL
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-medium text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Modo Offline Gratuito Activo
              </span>
            </div>
          </div>

          <nav
            aria-label="Secciones de la plataforma"
            className="-mb-px flex gap-1.5 overflow-x-auto pb-2"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition ${
                    active
                      ? "bg-taranis-oak text-taranis-bg shadow-sm"
                      : "border border-transparent bg-taranis-surface text-taranis-muted hover:border-taranis-border hover:text-taranis-ink"
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                        active
                          ? "bg-taranis-bg/20 text-taranis-bg"
                          : "bg-taranis-elevated text-taranis-oak"
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {activeTab === "overview" && <OverviewRoiTab />}
        {activeTab === "copilot" && <CopilotCalendarTab />}
        {activeTab === "visual" && <VisualStudioTab />}
        {activeTab === "triage" && <TriageTab />}
        {activeTab === "governance" && <GovernanceTab />}
        {activeTab === "live-ai" && <LiveAiTab />}
      </main>

      {/* Pie de página */}
      <footer className="border-t border-taranis-border bg-taranis-surface/50 py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 text-xs text-taranis-muted sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            Proyecto desarrollado por <strong className="text-taranis-ink">Mirian Yolanda Gonzalez</strong> — Grupo 11 (Alura &amp; Oracle Next Education).
          </p>
          <p>
            Supervisión Human-in-the-Loop (HITL) · Cumplimiento LGPD / Ley 25.326 / NR-17.
          </p>
        </div>
      </footer>
    </div>
  );
}
