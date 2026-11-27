"use client";

import React, { useEffect, useState } from "react";
import {
  Sparkles,
  KeyRound,
  Server,
  ShieldCheck,
  AlertTriangle,
  Loader2,
  Copy,
  Check,
  Lock,
} from "lucide-react";
import {
  ChannelType,
  HITL_CHECKLIST_ITEMS,
  ProductLine,
} from "@/data/taranisData";
import { HighlightedTags } from "./CopilotCalendarTab";

interface ServerCapabilities {
  serverEnabled: boolean;
  activeProvider: "gemini" | "openai" | null;
  quota: {
    usedToday: number;
    remaining: number;
    dailyLimit: number;
  };
}

export function LiveAiTab() {
  const [capabilities, setCapabilities] = useState<ServerCapabilities | null>(null);
  const [mode, setMode] = useState<"server" | "byok">("byok");
  const [provider, setProvider] = useState<"gemini" | "openai">("gemini");
  const [userApiKey, setUserApiKey] = useState<string>("");
  const [task, setTask] = useState<"cu1" | "cu3">("cu1");

  // Campos CU1
  const [channel, setChannel] = useState<ChannelType>("LinkedIn B2B");
  const [product, setProduct] = useState<ProductLine>("ErgoPro");
  const [audience, setAudience] = useState<string>(
    "Directores de RR. HH., Facilities y Arquitectura"
  );
  const [topic, setTopic] = useState<string>(
    "Cómo evaluar un espacio de trabajo desde la ergonomía activa antes de renovar mobiliario"
  );

  // Campos CU3
  const [platform, setPlatform] = useState<string>("LinkedIn DM");
  const [incomingMessage, setIncomingMessage] = useState<string>(
    "Hola, somos una empresa de 150 personas buscando presupuesto para 60 sillas ErgoPro y 15 escritorios SmartDesk."
  );

  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [resultText, setResultText] = useState<string | null>(null);
  const [piiWarnings, setPiiWarnings] = useState<string[]>([]);
  const [hitlChecks, setHitlChecks] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    fetch("/api/live-ai")
      .then((res) => res.json())
      .then((data: ServerCapabilities) => {
        if (!active) return;
        setCapabilities(data);
        if (data.serverEnabled && data.quota.remaining > 0) {
          setMode("server");
          if (data.activeProvider) setProvider(data.activeProvider);
        }
      })
      .catch(() => {
        // Si falla la consulta de estado, mantiene BYOK por defecto
      });
    return () => {
      active = false;
    };
  }, []);

  const completedChecks = HITL_CHECKLIST_ITEMS.filter((i) => hitlChecks[i.id]).length;
  const allHitlPassed = completedChecks === HITL_CHECKLIST_ITEMS.length;

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    setResultText(null);
    setPiiWarnings([]);
    setHitlChecks({});

    try {
      const res = await fetch("/api/live-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          provider,
          userApiKey: mode === "byok" ? userApiKey : undefined,
          task,
          channel,
          product,
          audience,
          topic,
          platform,
          incomingMessage,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || "No se pudo completar la generación en vivo.");
        if (data?.quota && capabilities) {
          setCapabilities({ ...capabilities, quota: data.quota });
        }
        return;
      }

      setResultText(data.output);
      setPiiWarnings(Array.isArray(data.piiWarnings) ? data.piiWarnings : []);
      if (data?.quota && capabilities) {
        setCapabilities({ ...capabilities, quota: data.quota });
      }
    } catch {
      setErrorMsg("Error de red al conectar con el endpoint /api/live-ai.");
    } finally {
      setLoading(false);
    }
  }

  async function copyResult() {
    if (!resultText || !allHitlPassed) return;
    try {
      await navigator.clipboard.writeText(resultText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Sin acceso
    }
  }

  return (
    <div className="space-y-6">
      {/* Encabezado y modos */}
      <section className="rounded-2xl border border-taranis-border bg-taranis-surface p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-taranis-oak">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Pestaña Opcional · Conexión Real con Modelos de Lenguaje</span>
            </div>
            <h2 className="mt-1 font-display text-xl font-semibold text-taranis-ink">
              Probar con IA en Vivo (Modo Servidor con Límite Diario o BYOK)
            </h2>
            <p className="mt-1 text-xs text-taranis-muted">
              El simulador offline funciona gratis sin clave. Si quieres probar generaciones reales con el System Prompt oficial de Taranis Black, usa la cuota del servidor (si está activada) o ingresa tu propia clave temporal (BYOK).
            </p>
          </div>

          <div className="rounded-xl border border-taranis-border bg-taranis-bg px-4 py-2.5 text-xs">
            {capabilities?.serverEnabled ? (
              <div className="space-y-0.5">
                <span className="block font-semibold text-emerald-400">
                  Servidor Activo ({capabilities.activeProvider?.toUpperCase()})
                </span>
                <span className="block text-taranis-muted">
                  Cuota restante hoy: {capabilities.quota.remaining} /{" "}
                  {capabilities.quota.dailyLimit} pruebas
                </span>
              </div>
            ) : (
              <div className="space-y-0.5">
                <span className="block font-semibold text-taranis-oak">
                  Modo Servidor Desactivado (Costo $0)
                </span>
                <span className="block text-taranis-muted">
                  Modo BYOK disponible para cualquier visitante
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Selector de Modo: Servidor vs BYOK */}
        <div className="grid gap-3 md:grid-cols-2">
          <button
            type="button"
            disabled={!capabilities?.serverEnabled}
            onClick={() => setMode("server")}
            className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
              mode === "server"
                ? "border-taranis-oak bg-taranis-elevated"
                : !capabilities?.serverEnabled
                ? "cursor-not-allowed border-taranis-border bg-taranis-bg/40 opacity-55"
                : "border-taranis-border bg-taranis-bg/70 hover:border-taranis-oak/50"
            }`}
          >
            <Server className="mt-0.5 h-5 w-5 shrink-0 text-taranis-oak" />
            <div>
              <p className="text-sm font-semibold text-taranis-ink">
                Opción 1: Usar API Key del Servidor (Límite diario)
              </p>
              <p className="mt-1 text-xs text-taranis-muted">
                {capabilities?.serverEnabled
                  ? `Disponible (${capabilities.quota.remaining} usos restantes hoy para tu IP). La clave permanece oculta en el servidor.`
                  : "Opcional: define GEMINI_API_KEY o OPENAI_API_KEY en Vercel/.env.local para habilitar pruebas gratuitas con tope diario."}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setMode("byok")}
            className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
              mode === "byok"
                ? "border-taranis-oak bg-taranis-elevated"
                : "border-taranis-border bg-taranis-bg/70 hover:border-taranis-oak/50"
            }`}
          >
            <KeyRound className="mt-0.5 h-5 w-5 shrink-0 text-taranis-oak" />
            <div>
              <p className="text-sm font-semibold text-taranis-ink">
                Opción 2: BYOK (Trae tu propia API Key)
              </p>
              <p className="mt-1 text-xs text-taranis-muted">
                Cualquier visitante puede pegar su clave temporal de Google Gemini o OpenAI. Zero Data Retention: no se guarda en navegador ni servidor.
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Formulario + Resultado */}
      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleGenerate}
          className="rounded-2xl border border-taranis-border bg-taranis-surface p-6 lg:col-span-5 space-y-4"
        >
          {mode === "byok" && (
            <div className="rounded-xl border border-taranis-oak/30 bg-taranis-bg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-taranis-oak">
                  Proveedor de IA (BYOK)
                </label>
                <span className="text-[11px] text-taranis-muted">Solo en memoria RAM</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setProvider("gemini")}
                  className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                    provider === "gemini"
                      ? "bg-taranis-oak text-taranis-bg"
                      : "border border-taranis-border bg-taranis-surface text-taranis-muted"
                  }`}
                >
                  Google Gemini
                </button>
                <button
                  type="button"
                  onClick={() => setProvider("openai")}
                  className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                    provider === "openai"
                      ? "bg-taranis-oak text-taranis-bg"
                      : "border border-taranis-border bg-taranis-surface text-taranis-muted"
                  }`}
                >
                  OpenAI
                </button>
              </div>
              <div>
                <label className="block text-xs text-taranis-muted">
                  Tu API Key ({provider === "gemini" ? "AIza..." : "sk-..."})
                </label>
                <input
                  type="password"
                  value={userApiKey}
                  onChange={(e) => setUserApiKey(e.target.value)}
                  placeholder={
                    provider === "gemini"
                      ? "Pega tu clave de Google AI Studio"
                      : "Pega tu clave de OpenAI"
                  }
                  autoComplete="off"
                  className="mt-1 w-full rounded-lg border border-taranis-border bg-taranis-surface px-3 py-2 text-xs text-taranis-ink focus:border-taranis-oak focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* Selector de Caso de Uso */}
          <div>
            <label className="block text-xs font-medium text-taranis-muted">
              ¿Qué quieres probar en vivo?
            </label>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTask("cu1")}
                className={`rounded-xl border px-3 py-2 text-xs font-medium transition ${
                  task === "cu1"
                    ? "border-taranis-oak bg-taranis-oak/15 text-taranis-oak"
                    : "border-taranis-border bg-taranis-bg text-taranis-muted"
                }`}
              >
                CU1: Redactor Multicanal
              </button>
              <button
                type="button"
                onClick={() => setTask("cu3")}
                className={`rounded-xl border px-3 py-2 text-xs font-medium transition ${
                  task === "cu3"
                    ? "border-taranis-oak bg-taranis-oak/15 text-taranis-oak"
                    : "border-taranis-border bg-taranis-bg text-taranis-muted"
                }`}
              >
                CU3: Triaje de Mensaje
              </button>
            </div>
          </div>

          {task === "cu1" ? (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-taranis-muted">Canal</label>
                  <select
                    value={channel}
                    onChange={(e) => setChannel(e.target.value as ChannelType)}
                    className="mt-1 w-full rounded-lg border border-taranis-border bg-taranis-bg px-3 py-2 text-xs text-taranis-ink focus:border-taranis-oak focus:outline-none"
                  >
                    <option value="LinkedIn B2B">LinkedIn B2B</option>
                    <option value="Instagram Carrusel">Instagram Carrusel</option>
                    <option value="TikTok / Reels">TikTok / Reels</option>
                    <option value="Email Marketing">Email Marketing</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-taranis-muted">Línea</label>
                  <select
                    value={product}
                    onChange={(e) => setProduct(e.target.value as ProductLine)}
                    className="mt-1 w-full rounded-lg border border-taranis-border bg-taranis-bg px-3 py-2 text-xs text-taranis-ink focus:border-taranis-oak focus:outline-none"
                  >
                    <option value="ErgoPro">ErgoPro</option>
                    <option value="SmartDesk">SmartDesk</option>
                    <option value="Silence">Silence</option>
                    <option value="General">General</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-taranis-muted">Público objetivo</label>
                <input
                  type="text"
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-taranis-border bg-taranis-bg px-3 py-2 text-xs text-taranis-ink focus:border-taranis-oak focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-taranis-muted">Tema o enfoque</label>
                <textarea
                  rows={3}
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-taranis-border bg-taranis-bg px-3 py-2 text-xs text-taranis-ink focus:border-taranis-oak focus:outline-none"
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-xs text-taranis-muted">Plataforma de origen</label>
                <select
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-taranis-border bg-taranis-bg px-3 py-2 text-xs text-taranis-ink focus:border-taranis-oak focus:outline-none"
                >
                  <option value="LinkedIn DM">LinkedIn DM</option>
                  <option value="Instagram DM">Instagram DM</option>
                  <option value="Comentario TikTok">Comentario TikTok</option>
                  <option value="Formulario Web">Formulario Web</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-taranis-muted">
                  Mensaje entrante (los datos personales se anonimizan antes de enviar)
                </label>
                <textarea
                  rows={4}
                  value={incomingMessage}
                  onChange={(e) => setIncomingMessage(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-taranis-border bg-taranis-bg px-3 py-2 text-xs text-taranis-ink focus:border-taranis-oak focus:outline-none"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-taranis-oak px-4 py-2.5 text-xs font-semibold text-taranis-bg transition hover:bg-taranis-oak/90 disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generando con System Prompt Oficial...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Ejecutar Prueba en Vivo
              </>
            )}
          </button>
        </form>

        {/* Salida generada + validación HITL */}
        <div className="rounded-2xl border border-taranis-border bg-taranis-surface p-6 lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between border-b border-taranis-border pb-3">
            <h3 className="font-display text-base font-semibold text-taranis-ink">
              Borrador Generado en Vivo + Revisión HITL
            </h3>
            {resultText && (
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  allHitlPassed
                    ? "bg-emerald-500/15 text-emerald-400"
                    : "bg-amber-500/15 text-amber-300"
                }`}
              >
                {allHitlPassed ? (
                  <>
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Aprobado HITL
                  </>
                ) : (
                  <>
                    <Lock className="h-3.5 w-3.5" />
                    Requiere Revisión HITL
                  </>
                )}
              </span>
            )}
          </div>

          {errorMsg && (
            <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-xs text-red-200">
              {errorMsg}
            </div>
          )}

          {piiWarnings.length > 0 && (
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs text-amber-200">
              <span className="flex items-center gap-1.5 font-semibold text-amber-300">
                <AlertTriangle className="h-4 w-4" />
                Protección LGPD / Ley 25.326 activada
              </span>
              <p className="mt-1">
                Se detectó ({piiWarnings.join(", ")}) en la entrada; los datos sensibles fueron anonimizados antes de enviarse al modelo.
              </p>
            </div>
          )}

          {!resultText && !errorMsg && (
            <div className="rounded-xl border border-dashed border-taranis-border bg-taranis-bg/40 p-8 text-center text-xs text-taranis-muted">
              Configura el modo Servidor o pega tu API key temporal (BYOK) a la izquierda y ejecuta una generación real para ver el resultado aquí.
            </div>
          )}

          {resultText && (
            <>
              <div className="whitespace-pre-wrap rounded-xl border border-taranis-border bg-taranis-bg p-4 text-xs leading-relaxed text-taranis-ink">
                <HighlightedTags text={resultText} />
              </div>

              <div className="space-y-2 rounded-xl border border-taranis-oak/30 bg-taranis-bg/60 p-4">
                <p className="text-xs font-semibold text-taranis-oak">
                  Checklist HITL Obligatorio ({completedChecks}/{HITL_CHECKLIST_ITEMS.length})
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {HITL_CHECKLIST_ITEMS.map((item) => (
                    <label
                      key={item.id}
                      className="flex cursor-pointer items-center gap-2 rounded-lg border border-taranis-border bg-taranis-surface px-3 py-2 text-[11px] text-taranis-ink"
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(hitlChecks[item.id])}
                        onChange={() =>
                          setHitlChecks((prev) => ({
                            ...prev,
                            [item.id]: !prev[item.id],
                          }))
                        }
                        className="h-3.5 w-3.5 accent-emerald-500"
                      />
                      <span>{item.title}</span>
                    </label>
                  ))}
                </div>
                <button
                  type="button"
                  disabled={!allHitlPassed}
                  onClick={copyResult}
                  className={`mt-2 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    allHitlPassed
                      ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                      : "cursor-not-allowed border border-taranis-border bg-taranis-surface text-taranis-muted"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Resultado Aprobado Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copiar Salida Aprobada (HITL)
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
