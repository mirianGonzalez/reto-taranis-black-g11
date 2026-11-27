import { NextRequest, NextResponse } from "next/server";
import { SYSTEM_PROMPT_CU1, SYSTEM_PROMPT_CU3 } from "@/data/taranisData";

interface RateEntry {
  date: string;
  count: number;
}

// Almacén en memoria para el límite diario por IP en modo servidor (sin persistencia de datos personales)
const ipQuotaMap = new Map<string, RateEntry>();

function getTodayUtc(): string {
  return new Date().toISOString().slice(0, 10);
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip") ?? "local-visitor";
}

function getServerConfig() {
  const preferred = (process.env.LIVE_AI_PROVIDER || "gemini").toLowerCase();
  const hasGemini = Boolean(process.env.GEMINI_API_KEY?.trim());
  const hasOpenAI = Boolean(process.env.OPENAI_API_KEY?.trim());
  const dailyLimit = Math.max(1, Number(process.env.LIVE_AI_DAILY_LIMIT || "5") || 5);

  let activeProvider: "gemini" | "openai" | null = null;
  if (preferred === "openai" && hasOpenAI) activeProvider = "openai";
  else if (preferred === "gemini" && hasGemini) activeProvider = "gemini";
  else if (hasGemini) activeProvider = "gemini";
  else if (hasOpenAI) activeProvider = "openai";

  return {
    serverEnabled: activeProvider !== null,
    activeProvider,
    dailyLimit,
  };
}

function getQuotaStatus(ip: string, dailyLimit: number) {
  const today = getTodayUtc();
  const entry = ipQuotaMap.get(ip);
  const usedToday = entry && entry.date === today ? entry.count : 0;
  return {
    usedToday,
    remaining: Math.max(0, dailyLimit - usedToday),
    dailyLimit,
  };
}

function incrementQuota(ip: string) {
  const today = getTodayUtc();
  const entry = ipQuotaMap.get(ip);
  if (!entry || entry.date !== today) {
    ipQuotaMap.set(ip, { date: today, count: 1 });
  } else {
    ipQuotaMap.set(ip, { date: today, count: entry.count + 1 });
  }
}

function detectPii(text: string): string[] {
  const findings: string[] = [];
  if (/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text)) {
    findings.push("correo electrónico");
  }
  if (/(?:\+?\d[\d\s\-().]{7,}\d)/.test(text)) {
    findings.push("número telefónico o identificador numérico");
  }
  return findings;
}

async function callGemini(apiKey: string, systemPrompt: string, userPrompt: string): Promise<string> {
  const model = "gemini-2.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemPrompt }],
      },
      contents: [
        {
          role: "user",
          parts: [{ text: userPrompt }],
        },
      ],
      generationConfig: {
        temperature: 0.5,
        maxOutputTokens: 1200,
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini respondió (${res.status}): ${errText.slice(0, 220)}`);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts
    ?.map((p: { text?: string }) => p.text ?? "")
    .join("")
    .trim();

  if (!text) {
    throw new Error("Gemini no devolvió contenido utilizable.");
  }
  return text;
}

async function callOpenAI(apiKey: string, systemPrompt: string, userPrompt: string): Promise<string> {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      temperature: 0.5,
      max_tokens: 1200,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`OpenAI respondió (${res.status}): ${errText.slice(0, 220)}`);
  }

  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content?.trim();
  if (!text) {
    throw new Error("OpenAI no devolvió contenido utilizable.");
  }
  return text;
}

export async function GET(req: NextRequest) {
  const cfg = getServerConfig();
  const ip = getClientIp(req);
  const quota = getQuotaStatus(ip, cfg.dailyLimit);

  return NextResponse.json({
    serverEnabled: cfg.serverEnabled,
    activeProvider: cfg.activeProvider,
    quota,
    byokSupported: true,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const mode = body?.mode === "server" ? "server" : "byok";
    const task = body?.task === "cu3" ? "cu3" : "cu1";
    const requestedProvider = body?.provider === "openai" ? "openai" : "gemini";

    const cfg = getServerConfig();
    const ip = getClientIp(req);

    let apiKey = "";
    let provider: "gemini" | "openai" = requestedProvider;

    if (mode === "server") {
      if (!cfg.serverEnabled || !cfg.activeProvider) {
        return NextResponse.json(
          {
            error:
              "El modo servidor no está activado en este despliegue. Usa el Simulador Offline o selecciona el modo BYOK con tu propia API key.",
          },
          { status: 400 }
        );
      }

      const quota = getQuotaStatus(ip, cfg.dailyLimit);
      if (quota.remaining <= 0) {
        return NextResponse.json(
          {
            error: `Alcanzaste el límite diario de ${cfg.dailyLimit} pruebas gratuitas en modo servidor. Puedes continuar sin límite usando el modo BYOK con tu propia clave.`,
            quota,
          },
          { status: 429 }
        );
      }

      provider = cfg.activeProvider;
      apiKey =
        provider === "openai"
          ? (process.env.OPENAI_API_KEY ?? "").trim()
          : (process.env.GEMINI_API_KEY ?? "").trim();
    } else {
      apiKey = typeof body?.userApiKey === "string" ? body.userApiKey.trim() : "";
      if (!apiKey || apiKey.length < 12) {
        return NextResponse.json(
          { error: "Ingresa una API key válida en modo BYOK para ejecutar la prueba en vivo." },
          { status: 400 }
        );
      }
    }

    let systemPrompt = SYSTEM_PROMPT_CU1;
    let userPrompt = "";
    let piiWarnings: string[] = [];

    if (task === "cu1") {
      const channel = String(body?.channel || "LinkedIn B2B").slice(0, 80);
      const product = String(body?.product || "ErgoPro").slice(0, 60);
      const topic = String(body?.topic || "").trim().slice(0, 300);
      const audience = String(body?.audience || "Decisores B2B (RR. HH. y Facilities)").slice(0, 160);

      if (!topic) {
        return NextResponse.json(
          { error: "Escribe un tema o consigna para generar la pieza multicanal." },
          { status: 400 }
        );
      }

      piiWarnings = detectPii(`${topic} ${audience}`);
      userPrompt = `Genera una pieza de contenido para Taranis Black con estos parámetros:
- Canal objetivo: ${channel}
- Línea de producto: ${product}
- Público objetivo: ${audience}
- Tema / Enfoque: ${topic}

Recuerda respetar estrictamente los 4 pilares (Científico, Empático, Sofisticado, Sencillo), marcar [VERIFICAR] si falta respaldo técnico oficial y cumplir exactamente el FORMATO DE SALIDA OBLIGATORIO.`;
    } else {
      systemPrompt = SYSTEM_PROMPT_CU3;
      const platform = String(body?.platform || "Instagram DM").slice(0, 60);
      const incomingMessage = String(body?.incomingMessage || "").trim().slice(0, 600);

      if (!incomingMessage) {
        return NextResponse.json(
          { error: "Escribe o pega un mensaje entrante de ejemplo para clasificar." },
          { status: 400 }
        );
      }

      piiWarnings = detectPii(incomingMessage);
      const sanitizedMessage = incomingMessage
        .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[EMAIL_ANONIMIZADO]")
        .replace(/(?:\+?\d[\d\s\-().]{7,}\d)/g, "[TELÉFONO_ANONIMIZADO]");

      userPrompt = `Analiza el siguiente mensaje entrante recibido por ${platform} (ya anonimizado antes de analítica conforme a LGPD / Ley 25.326):

"${sanitizedMessage}"

Devuelve exactamente:
INTENCIÓN: [Categoría]
PRIORIDAD Y SLA: [Prioridad y acción recomendada]
ALERTA PRIVACIDAD LGPD / LEY 25.326: [Si requiere consentimiento antes de CRM]
BORRADOR DE RESPUESTA HITL: [Texto listo para revisión humana]`;
    }

    const output =
      provider === "openai"
        ? await callOpenAI(apiKey, systemPrompt, userPrompt)
        : await callGemini(apiKey, systemPrompt, userPrompt);

    if (mode === "server") {
      incrementQuota(ip);
    }

    const updatedQuota = getQuotaStatus(ip, cfg.dailyLimit);

    return NextResponse.json({
      output,
      providerUsed: provider,
      modeUsed: mode,
      piiWarnings,
      quota: updatedQuota,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Error inesperado al procesar la solicitud de IA.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
