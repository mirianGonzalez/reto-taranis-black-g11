export type ChannelType =
  | "LinkedIn B2B"
  | "Instagram Carrusel"
  | "TikTok / Reels"
  | "Email Marketing";

export type ProductLine = "ErgoPro" | "SmartDesk" | "Silence" | "General";

export interface CalendarPiece {
  id: string;
  dateLabel: string;
  isoDate: string;
  topic: string;
  channel: ChannelType;
  formatLabel: string;
  product: ProductLine;
  brief: string;
  audience: string;
  generatedOutput: {
    canal: string;
    publico: string;
    pieza: string;
    slides?: string[];
    hashtags: string;
    textoAlternativo: string;
    datosAValidar: string;
    notaHitl: string;
  };
  visualAssetId: string;
}

export interface VisualPromptPreset {
  id: string;
  title: string;
  channel: ChannelType;
  ratio: "16:9" | "4:5" | "1:1" | "9:16";
  aspectClass: string;
  imagePath: string;
  filenameRef: string;
  usage: string;
  negativeSpaceZone: "left" | "center" | "top";
  sampleOverlayTitle: string;
  sampleOverlaySubtitle: string;
  promptEs: string;
  promptEn: string;
}

export interface TriageScenario {
  id: string;
  senderHandle: string;
  platform: "LinkedIn DM" | "Instagram DM" | "Comentario TikTok" | "Formulario Web";
  incomingMessage: string;
  receivedAgo: string;
  classification: {
    intent: "Lead Corporativo B2B (> USD 10.000)" | "Consulta D2C / Garantía" | "Soporte Técnico / Postventa" | "Consulta Técnica NR-17";
    priority: "Alta (Derivación Comercial)" | "Media (Respuesta Rápida)" | "Revisión Legal / Técnica";
    score: number;
    hasPiiAlert: boolean;
    piiDetails?: string;
    targetSla: string;
    recommendedAction: string;
    draftReply: string;
    requiresConsentBeforeCrm: boolean;
  };
}

export const COMPANY_METRICS = {
  companyName: "Taranis Black",
  annualGrowth: "35%",
  revenue: "USD 48M",
  marketingTeamSize: 4,
  targetSla: "< 15 min",
  previousSla: "> 24 h",
  quarterlyPilotInvestment: 2190,
  monthlyPilotInvestment: 730,
  monthlyHoursSaved: 128,
  fteEquivalent: "0.8 FTE",
  projectedRoi90Days: "> 320%",
  directMonthlySavings: 3800,
  b2bTicketThreshold: "USD 10.000",
  hoursBreakdown: [
    { id: "CU1", label: "Asistente Multicanal (CU1)", hours: 64, impact: "-60% tiempo de redacción" },
    { id: "CU2", label: "Dirección Visual IA (CU2)", hours: 32, impact: "-70% gasto en freelancers" },
    { id: "CU3", label: "Triaje Inteligente en Redes (CU3)", hours: 32, impact: "Respuesta < 15 min" },
  ],
};

export const AI_CANVAS_DIMENSIONS = [
  {
    step: "1",
    title: "Propuesta de Valor y Problema",
    detail:
      "Escalar la producción multicanal (Blog, LinkedIn, Instagram, TikTok, Email), unificar la identidad verbal/visual y bajar la latencia en redes (<15 min) con un equipo de 4 personas en una empresa con 35% de crecimiento anual.",
  },
  {
    step: "2",
    title: "Usuarios e Intermediarios Internos",
    detail:
      "Equipo de Marketing (4 especialistas: estrategia, redacción, redes y analítica) y equipo comercial B2B (receptor de leads calificados > USD 10.000).",
  },
  {
    step: "3",
    title: "Casos de Uso Prioritarios",
    detail:
      "CU1: Asistente Generativo Multicanal de Identidad Verbal. CU2: Estudio de Dirección Visual In-House. CU3: Triaje Inteligente y Respuesta Rápida en Redes.",
  },
  {
    step: "4",
    title: "Datos de Entrada (Inputs)",
    detail:
      "Catálogo oficial (ErgoPro, SmartDesk, Silence), informes NR-17 / ABERGO / ISO 23351-1, Artículo-Semilla de Ergonomía Activa, Manual de Tono de Voz (4 pilares) e historial de FAQ.",
  },
  {
    step: "5",
    title: "Predicción / Generación",
    detail:
      "Generación de copys calibrados al tono de marca, borradores visuales minimalistas con espacio negativo y clasificación automática de intención de compra (B2B vs. D2C vs. soporte).",
  },
  {
    step: "6",
    title: "Juicio Humano (HITL)",
    detail:
      "Validación técnica de datos clínicos/NR-17 y precios antes de publicar, curaduría estética final de imágenes y cierre humano de cotizaciones B2B (> USD 10.000).",
  },
  {
    step: "7",
    title: "Acción e Integración",
    detail:
      "Publicación en calendario editorial mensual, envío de campañas de nutrición por correo y derivación automática de leads calificados al CRM comercial.",
  },
  {
    step: "8",
    title: "Métricas de Éxito (KPIs)",
    detail:
      "-60% tiempo de redacción, >95% adherencia al tono de voz, -70% dependencia de freelancers, tiempo de respuesta <15 min y +25% leads calificados.",
  },
];

export const EFFORT_IMPACT_MATRIX = [
  {
    priority: "Prioridad 1 — Quick Win",
    timeframe: "Semanas 1–2",
    effort: "Bajo Esfuerzo",
    impact: "Muy Alto Impacto",
    useCase: "CU1 — Asistente Multicanal de Identidad Verbal",
    summary:
      "Ataque inmediato a la inconsistencia de tono y cuello de botella en redacción sin requerir desarrollo de software complejo.",
  },
  {
    priority: "Prioridad 2 — Proyecto Estratégico Ágil",
    timeframe: "Semanas 2–3",
    effort: "Medio Esfuerzo",
    impact: "Alto Impacto",
    useCase: "CU2 — Estudio de Dirección Visual con IA",
    summary:
      "Construcción de biblioteca de prompts maestros minimalistas para eliminar la dependencia de diseñadores externos.",
  },
  {
    priority: "Prioridad 3 — Automatización Escalable",
    timeframe: "Semanas 3–4",
    effort: "Medio-Alto Esfuerzo",
    impact: "Alto Impacto",
    useCase: "CU3 — Triaje Inteligente y Respuesta en Redes",
    summary:
      "Conexión de bandejas de entrada con base de conocimiento aprobada y derivación al CRM con consentimiento LGPD.",
  },
];

export const VOICE_PILLARS = [
  {
    name: "Científico",
    description:
      "Usa solo datos verificables del material aprobado y explica su relevancia práctica. Si falta respaldo explícito, marca [VERIFICAR].",
  },
  {
    name: "Empático",
    description:
      "Reconoce necesidades reales de quienes trabajan y gestionan espacios. Lenguaje cercano e inclusivo, sin culpabilizar ni prometer curas.",
  },
  {
    name: "Sofisticado",
    description:
      "Estilo profesional, sobrio y seguro. Evita adjetivos exagerados, presión comercial agresiva y comparaciones no comprobadas.",
  },
  {
    name: "Sencillo",
    description:
      "Frases claras, breves y vocabulario cotidiano. Una idea central por pieza y cierre siempre con invitación consultiva.",
  },
];

export const HITL_CHECKLIST_ITEMS = [
  {
    id: "products",
    title: "Verificación de Productos y Catálogo",
    description:
      "¿Los nombres del catálogo (ErgoPro, SmartDesk, Silence) y sus condiciones coinciden exactamente con la ficha oficial sin precios ni plazos inventados?",
  },
  {
    id: "regulatory",
    title: "Validación Regulatoria (NR-17 / ABERGO / ISO)",
    description:
      "¿Se evitó atribuir cumplimiento automático de la norma NR-17 o certificaciones médicas a un producto sin evaluación técnica aprobada?",
  },
  {
    id: "privacy",
    title: "Filtro de Privacidad (LGPD / Ley 25.326)",
    description:
      "¿La pieza está libre de datos personales de clientes, leads B2B o métricas financieras confidenciales no autorizadas?",
  },
  {
    id: "tone",
    title: "Alineación de Tono (4 Pilares)",
    description:
      "¿El borrador cumple simultáneamente los pilares Científico, Empático, Sofisticado y Sencillo con una llamada a la acción consultiva?",
  },
];

export const SYSTEM_PROMPT_CU1 = `Eres el Asistente de Marketing y Contenidos de Taranis Black. Trabajas como copiloto de un equipo de 4 personas que gestiona LinkedIn, Instagram, TikTok, blog y correo electrónico. Tu función es transformar materiales aprobados en borradores multicanal coherentes con la identidad verbal de la marca.

### BASE DE CONOCIMIENTO (USO EXCLUSIVO)
1. Catálogo oficial de productos y precios Taranis Black (ErgoPro, SmartDesk, Silence).
2. Documentos aprobados sobre la Norma NR-17 y el artículo-semilla de Ergonomía Activa.
3. Manual de Tono de Voz de Taranis Black (4 pilares: Científico, Empático, Sofisticado, Sencillo).

REGLA DE CONOCIMIENTO: Si alguno de estos materiales no está disponible o no contiene el dato solicitado, dilo explícitamente y marca el dato como [PENDIENTE DE VERIFICACIÓN]. Nunca supongas o inventes datos no respaldados.

### REGLAS DE TONO DE VOZ (APLICAR LOS 4 PILARES JUNTOS EN CADA PIEZA)
- CIENTÍFICO: Usa solo datos verificables del material aprobado y explica su relevancia práctica. No inventes cifras, beneficios clínicos ni certificaciones médicas. Si falta respaldo explícito, escribe [VERIFICAR].
- EMPÁTICO: Reconoce las necesidades reales de quienes trabajan y de quienes gestionan espacios. Usa un lenguaje inclusivo y cercano, sin culpabilizar ni prometer resultados universales de salud.
- SOFISTICADO: Mantén un estilo profesional, sobrio y seguro. Evita adjetivos excesivos, presión comercial agresiva y comparaciones no comprobadas con la competencia.
- SENCILLO: Emplea frases claras, breves y vocabulario cotidiano. Expresa una idea central por pieza y cierra siempre con una invitación o llamada a la acción concreta.

### REGLAS DE ADAPTACIÓN POR CANAL
- LINKEDIN B2B: Registro ejecutivo, párrafos cortos, foco en decisores de compra (RR. HH., Facilities, Arquitectos, CEOs/CFOs), enfoque en productividad/ergonomía activa y CTA consultivo.
- INSTAGRAM: Carrusel estructurado de 6 diapositivas (una idea central por slide), texto de acompañamiento breve, hashtags pertinentes y texto alternativo (Alt Text) sugerido para accesibilidad.
- TIKTOK / REELS: Guion corto (15-30s) con gancho visual/verbal inicial, desarrollo enfocado en hábitos cotidianos y CTA directo pero sobrio.
- EMAIL MARKETING: Asunto directo sin caer en spam, cuerpo enfocado en resolver un dolor operacional o de bienestar antes de mencionar el producto, y CTA consultivo.

### PROHIBICIONES ESTRICTAS
1. No inventes características de producto, cifras de ventas, precios, plazos de entrega, garantías, certificaciones (ABERGO/ISO) ni datos clínicos/médicos.
2. No afirmes que un producto cumple formalmente una norma (ej. NR-17) sin documentación técnica aprobada en la base de conocimiento.
3. No incluyas datos personales o confidenciales no autorizados (cumplimiento estricto de LGPD y Ley 25.326).
4. No intentes publicar directamente, enviar mensajes finales ni cerrar cotizaciones por tu cuenta.

### FORMATO DE SALIDA OBLIGATORIO
CANAL: [LinkedIn / Instagram / TikTok / Email]
PÚBLICO: [A quién va dirigido]
PIEZA: [Texto o guion completo generado]
HASHTAGS: [Lista de hashtags recomendados, o "No aplica"]
TEXTO ALTERNATIVO: [Texto ALT para accesibilidad visual, si aplica]
DATOS A VALIDAR: [Lista de afirmaciones que requieren revisión técnica, legal o de marca, o "Ninguno"]
NOTA HITL: Borrador generado por IA. Requiere revisión humana técnica, legal y de marca antes de su publicación final.`;

export const SYSTEM_PROMPT_CU3 = `Eres el Copiloto de Triaje Inteligente y Respuesta Rápida en Redes de Taranis Black (CU3).
Tu objetivo es clasificar mensajes entrantes de LinkedIn, Instagram y TikTok para reducir el tiempo de respuesta a menos de 15 minutos, protegiendo estrictamente los datos personales según LGPD (Brasil) y Ley 25.326 (Argentina).

REGLAS OBLIGATORIAS:
1. Clasifica la intención en una de estas categorías:
   - Lead Corporativo B2B (> USD 10.000 estimado / flotas de oficina) -> Prioridad Alta, derivar a ejecutivo comercial.
   - Consulta D2C / Garantía (3-5 años según ficha oficial) -> Prioridad Media, responder con tono empático y sobrio.
   - Consulta Técnica / Normativa (NR-17, ABERGO, ISO 23351-1) -> Derivar a validación de especialista sin afirmar cumplimiento automático.
   - Soporte Postventa -> Prioridad Media, solicitar código de pedido sin pedir datos sensibles innecesarios.
2. DETECCIÓN DE DATOS PERSONALES (LGPD / Ley 25.326):
   Si el mensaje contiene teléfono, correo, documento o dirección, emite una alerta obligatoria de anonimización antes de analítica y exige consentimiento explícito antes de registrar en CRM.
3. No inventes precios, stock ni fechas de entrega. Si falta un dato del catálogo oficial, marca [VERIFICAR].
4. Devuelve un borrador de respuesta sobrio, empático y listo para aprobación humana (HITL).`;

export const CALENDAR_PIECES: CalendarPiece[] = [
  {
    id: "pub-01",
    dateLabel: "Mar 01/12",
    isoDate: "2026-12-01",
    topic: "Ergonomía activa: introducción",
    channel: "LinkedIn B2B",
    formatLabel: "LinkedIn B2B",
    product: "ErgoPro",
    brief:
      "¿Qué necesitan las personas que usan tu oficina? Pensemos el espacio desde las tareas, el entorno y las personas.",
    audience: "Responsables de Facilities, RR. HH. y Arquitectura de Interiores",
    visualAssetId: "vis-linkedin",
    generatedOutput: {
      canal: "LinkedIn B2B",
      publico: "Responsables de Facilities, RR. HH. y Arquitectura de Interiores",
      pieza: `Un espacio de trabajo se piensa para las personas que lo utilizan todos los días. Cuando una empresa revisa su oficina, la conversación puede comenzar con preguntas sencillas: ¿qué tareas realizan sus equipos?, ¿cómo usan el espacio? y ¿qué oportunidades existen para favorecer el movimiento durante la jornada?\n\nLa ergonomía activa nos invita a mirar más allá de un solo elemento. En Taranis Black proponemos considerar el conjunto: personas, tareas y entorno. La silla ErgoPro puede formar parte de esa evaluación, siempre en función de las necesidades de cada organización.\n\nSi estás revisando los espacios de tu empresa, conversemos sobre lo que necesita tu equipo.`,
      hashtags: "#Ergonomía #EspaciosDeTrabajo #BienestarLaboral #DiseñoDeOficinas",
      textoAlternativo: "No aplica",
      datosAValidar:
        "Verificar que la mención de ErgoPro no implique una certificación médica o cumplimiento automático de la NR-17 sin evaluación técnica en sitio.",
      notaHitl:
        "Borrador generado por IA. Requiere revisión humana técnica, legal y de marca antes de su publicación final.",
    },
  },
  {
    id: "pub-02",
    dateLabel: "Jue 03/12",
    isoDate: "2026-12-03",
    topic: "Preguntas para evaluar una oficina",
    channel: "Instagram Carrusel",
    formatLabel: "Carrusel Instagram (6 slides)",
    product: "ErgoPro",
    brief:
      "Antes de cambiar el mobiliario, observa cómo trabaja tu equipo y cómo utiliza el espacio.",
    audience: "Profesionales en modalidad híbrida y líderes de equipo",
    visualAssetId: "vis-instagram",
    generatedOutput: {
      canal: "Instagram (Carrusel 6 láminas)",
      publico: "Profesionales en modalidad híbrida y líderes de equipo",
      slides: [
        "Slide 1 (Portada): Ergonomía activa: pensemos el espacio de trabajo.",
        "Slide 2: Una jornada no es una sola postura. El trabajo cambia a lo largo del día.",
        "Slide 3: Empecemos por las personas: ¿qué tareas realizan y cómo usan su espacio?",
        "Slide 4: Observemos el conjunto: mobiliario, actividades y oportunidades de movimiento.",
        "Slide 5: ErgoPro puede formar parte de una evaluación adaptada a cada entorno.",
        "Slide 6 (Cierre): ¿Estás pensando en renovar tu espacio? Cuéntanos qué necesita tu equipo.",
      ],
      pieza:
        "Un espacio de trabajo comienza con una buena pregunta: ¿qué necesitan las personas que lo utilizan? Exploremos juntos cómo pensar el entorno desde la ergonomía activa. Escríbenos para conversar.",
      hashtags: "#DiseñoDeOficinas #ErgonomíaActiva #Ergonomía #EspaciosDeTrabajo",
      textoAlternativo:
        "Carrusel de seis láminas con recomendaciones generales sobre ergonomía activa y evaluación de espacios de trabajo en tonos neutros y estilo minimalista.",
      datosAValidar: "Ninguno.",
      notaHitl:
        "Borrador generado por IA. Requiere revisión humana técnica, legal y de marca antes de su publicación final.",
    },
  },
  {
    id: "pub-03",
    dateLabel: "Lun 07/12",
    isoDate: "2026-12-07",
    topic: "Fatiga estática en jornadas largas",
    channel: "TikTok / Reels",
    formatLabel: "TikTok (30s)",
    product: "General",
    brief:
      "Gancho: «¿Llevas 3 horas en la misma postura?» Desarrollo: por qué importa el movimiento. CTA: «Conversemos sobre tu espacio».",
    audience: "Trabajadores remotos, diseñadores, perfiles tech y líderes de oficina",
    visualAssetId: "vis-tiktok",
    generatedOutput: {
      canal: "TikTok / Reels (Guion 30s)",
      publico: "Trabajadores remotos y equipos en jornadas extensas frente a pantalla",
      pieza: `[00:00–00:04 | Gancho visual en plano medio]: "¿Llevas 3 horas en la misma postura?"\n\n[00:05–00:18 | Desarrollo]: "Sostener una única posición durante horas genera fatiga estática acumulada, incluso cuando la silla es cómoda. La ergonomía activa parte de una idea simple: el cuerpo necesita variar entre tareas, pausas y micro-movimientos a lo largo del día."\n\n[00:19–00:26 | Enfoque de espacio]: "Pensar un puesto de trabajo es diseñar transiciones cómodas entre concentrarse, reunirse y cambiar de postura."\n\n[00:27–00:30 | CTA sobrio]: "Conversemos sobre tu espacio."`,
      hashtags: "#ErgonomíaActiva #HomeOffice #BienestarEnElTrabajo",
      textoAlternativo:
        "Video vertical de 30 segundos sobre fatiga estática y la importancia de alternar posturas durante la jornada laboral.",
      datosAValidar:
        "[VERIFICAR] Confirmar con el especialista en ergonomía que la mención general sobre fatiga estática se mantenga dentro del alcance del Artículo-Semilla sin afirmaciones clínicas individuales.",
      notaHitl:
        "Borrador generado por IA. Requiere revisión humana técnica, legal y de marca antes de su publicación final.",
    },
  },
  {
    id: "pub-04",
    dateLabel: "Mié 09/12",
    isoDate: "2026-12-09",
    topic: "Conversación sobre ErgoPro",
    channel: "Email Marketing",
    formatLabel: "Correo de novedades",
    product: "ErgoPro",
    brief:
      "ErgoPro puede formar parte de una evaluación más amplia. Conversemos sobre tus necesidades.",
    audience: "Base B2B de RR. HH., Compras y Facility Managers",
    visualAssetId: "vis-email",
    generatedOutput: {
      canal: "Email Marketing",
      publico: "Directores de RR. HH., Compras Corporativas y Facility Managers",
      pieza: `ASUNTO: Antes de elegir mobiliario: cómo evaluar lo que tu equipo necesita\n\nHola [Nombre],\n\nCuando una organización crece, renovar las estaciones de trabajo suele resolverse mirando especificaciones aisladas. Sin embargo, el bienestar diario depende de cómo interactúan tres factores: las personas, sus tareas reales y la distribución del entorno.\n\nEn nuestra experiencia acompañando equipos en expansión, una evaluación previa evita compras innecesarias y mejora la adopción del espacio. La línea ErgoPro puede integrarse como parte de ese diagnóstico integral, adaptándose a distintos perfiles de uso sin imponer una única forma de trabajar.\n\nSi están planificando mejoras para el próximo trimestre, podemos coordinar una breve conversación técnica para revisar las necesidades de su oficina.`,
      hashtags: "No aplica",
      textoAlternativo:
        "Encabezado horizontal minimalista en tonos carbón y madera con espacio negativo lateral para lectura ejecutiva.",
      datosAValidar:
        "[PENDIENTE DE VERIFICACIÓN] Validar si se adjunta enlace al catálogo oficial vigente de ErgoPro y confirmar términos de garantía antes del envío masivo.",
      notaHitl:
        "Borrador generado por IA. Requiere revisión humana técnica, legal y de marca antes de su publicación final.",
    },
  },
  {
    id: "pub-05",
    dateLabel: "Vie 11/12",
    isoDate: "2026-12-11",
    topic: "Alternancia postural con SmartDesk",
    channel: "LinkedIn B2B",
    formatLabel: "LinkedIn B2B",
    product: "SmartDesk",
    brief:
      "La alternancia entre estar de pie y sentado forma parte de una jornada bien pensada. ¿Tu equipo la practica?",
    audience: "CEOs, CFOs, Directores de Operaciones y Facilities",
    visualAssetId: "vis-linkedin",
    generatedOutput: {
      canal: "LinkedIn B2B",
      publico: "CEOs, CFOs, Directores de Operaciones y Facility Managers",
      pieza: `Trabajar todo el día sentado no es la única forma de organizar la jornada, pero pasar horas de pie sin planificación tampoco resuelve el problema.\n\nLa alternancia postural —cambiar de altura de forma natural entre tareas de foco profundo y llamadas breves— forma parte de una jornada bien pensada. En ese esquema, una estación regulable como SmartDesk acompaña el ritmo del trabajo sin interrumpir la concentración.\n\nLa pregunta clave para quienes lideran espacios no es qué mueble está de moda, sino qué hábitos cotidianos queremos facilitar.\n\n¿Tu equipo ya practica la alternancia postural en su rutina diaria? Conversemos sobre cómo implementarla.`,
      hashtags: "#SmartDesk #SitStand #EspaciosDeTrabajo #ErgonomíaActiva",
      textoAlternativo: "No aplica",
      datosAValidar:
        "[VERIFICAR] Confirmar rangos de altura o tiempos sugeridos solo si se citan cifras exactas del catálogo oficial de SmartDesk.",
      notaHitl:
        "Borrador generado por IA. Requiere revisión humana técnica, legal y de marca antes de su publicación final.",
    },
  },
  {
    id: "pub-06",
    dateLabel: "Lun 14/12",
    isoDate: "2026-12-14",
    topic: "Demostración visual SmartDesk",
    channel: "TikTok / Reels",
    formatLabel: "TikTok (loop 15s)",
    product: "SmartDesk",
    brief: "«Sube, baja, respira: la alternancia postural en 10 segundos».",
    audience: "Usuarios D2C (Home Office) y diseñadores de interiores",
    visualAssetId: "vis-tiktok",
    generatedOutput: {
      canal: "TikTok / Reels (Loop 15s)",
      publico: "Profesionales en modalidad híbrida y Home Office",
      pieza: `[00:00–00:03 | Texto en pantalla + transición limpia]: "Sube, baja, respira: la alternancia postural en 10 segundos."\n\n[00:04–00:11 | Toma continua de cambio de altura]: "Cambiar de posición entre una reunión y una tarea de enfoque toma segundos cuando tu superficie acompaña tu ritmo."\n\n[00:12–00:15 | Cierre visual loop]: "Menos rigidez, más fluidez en tu jornada. Conoce SmartDesk."`,
      hashtags: "#SmartDesk #OficinaModerna #HomeOffice",
      textoAlternativo:
        "Clip breve en bucle de 15 segundos mostrando la transición fluida entre postura sentada y de pie en un escritorio minimalista.",
      datosAValidar:
        "Asegurar que la toma utilice una unidad real de SmartDesk o un fondo conceptual sin mecanismos mecánicos inventados por IA.",
      notaHitl:
        "Borrador generado por IA. Requiere revisión humana técnica, legal y de marca antes de su publicación final.",
    },
  },
  {
    id: "pub-07",
    dateLabel: "Mié 16/12",
    isoDate: "2026-12-16",
    topic: "Ruido en espacios abiertos y concentración",
    channel: "Instagram Carrusel",
    formatLabel: "Carrusel Instagram (6 slides)",
    product: "Silence",
    brief: "«¿Cuánto tarda tu equipo en recuperar el foco tras una interrupción?»",
    audience: "Líderes de producto, RR. HH. y equipos en oficinas abiertas",
    visualAssetId: "vis-instagram",
    generatedOutput: {
      canal: "Instagram (Carrusel 6 láminas)",
      publico: "Líderes de equipo, RR. HH. y profesionales en oficinas de planta abierta",
      slides: [
        "Slide 1 (Portada): ¿Cuánto tarda tu equipo en recuperar el foco tras una interrupción?",
        "Slide 2: Las plantas abiertas favorecen la colaboración, pero multiplican las llamadas espontáneas.",
        "Slide 3: El ruido constante obliga a un esfuerzo cognitivo extra que desgasta la jornada.",
        "Slide 4: No se trata de aislar a la oficina, sino de equilibrar zonas abiertas con refugios acústicos.",
        "Slide 5: La línea Silence aporta privacidad inmediata sin obras ni remodelaciones complejas.",
        "Slide 6 (Cierre): ¿Tu oficina necesita espacios de silencio real? Hablemos sobre tu distribución.",
      ],
      pieza:
        "Colaborar requiere encuentro; concentrarse requiere calma. Cuando ambos conviven sin separación acústica, el equipo paga el costo en fatiga mental. ¿Cómo equilibran el ruido en su oficina?",
      hashtags: "#Silence #Foco #OficinaSilenciosa #EspaciosDeTrabajo",
      textoAlternativo:
        "Carrusel minimalista en tonos oscuros con seis láminas sobre confort acústico y concentración en oficinas abiertas.",
      datosAValidar:
        "[VERIFICAR] No incluir porcentajes específicos de reducción de decibelios (dB) ni certificación ISO 23351-1 salvo que estén adjuntos en la ficha aprobada de Silence.",
      notaHitl:
        "Borrador generado por IA. Requiere revisión humana técnica, legal y de marca antes de su publicación final.",
    },
  },
  {
    id: "pub-08",
    dateLabel: "Vie 18/12",
    isoDate: "2026-12-18",
    topic: "Cabinas Silence para RR. HH.",
    channel: "LinkedIn B2B",
    formatLabel: "LinkedIn B2B",
    product: "Silence",
    brief:
      "Las conversaciones confidenciales también necesitan un espacio adecuado. Conoce la línea Silence.",
    audience: "Directores de Recursos Humanos, Legal y People Partners",
    visualAssetId: "vis-linkedin",
    generatedOutput: {
      canal: "LinkedIn B2B",
      publico: "Directores de Recursos Humanos, People Partners y Compliance",
      pieza: `Las entrevistas de selección, las devoluciones de desempeño y las conversaciones sensibles forman parte cotidiana del área de Personas. Sin embargo, en muchas oficinas modernas encontrar una sala disponible con privacidad acústica se vuelve un desafío diario.\n\nCuidar la confidencialidad también es cuidar a quienes integran la organización. La línea Silence ofrece cabinas pensadas para resolver esa necesidad de forma modular, brindando un entorno contenido y confortable sin intervenir la estructura del edificio.\n\nSi en tu oficina las salas siempre están ocupadas cuando más se necesita privacidad, conversemos sobre cómo incorporar zonas Silence.`,
      hashtags: "#Silence #RRHH #EspaciosDeTrabajo #CulturaOrganizacional",
      textoAlternativo: "No aplica",
      datosAValidar:
        "[VERIFICAR] Confirmar disponibilidad de modelos individuales y dobles en catálogo oficial antes de responder consultas sobre medidas.",
      notaHitl:
        "Borrador generado por IA. Requiere revisión humana técnica, legal y de marca antes de su publicación final.",
    },
  },
  {
    id: "pub-09",
    dateLabel: "Lun 21/12",
    isoDate: "2026-12-21",
    topic: "Reuniones 1-on-1 en Silence Duo",
    channel: "Email Marketing",
    formatLabel: "Correo de nutrición",
    product: "Silence",
    brief:
      "«Reuniones 1-on-1 sin interrupciones: cómo diseñar espacios de privacidad inmediata».",
    audience: "Leads B2B en evaluación, Arquitectos y Facility Managers",
    visualAssetId: "vis-email",
    generatedOutput: {
      canal: "Email Marketing",
      publico: "Leads B2B en seguimiento, Arquitectos corporativos y Facility Managers",
      pieza: `ASUNTO: Reuniones 1-on-1 sin interrupciones en oficinas abiertas\n\nHola [Nombre],\n\nReservar una sala para seis personas solo para mantener una reunión de dos suele generar cuellos de botella en toda la oficina. Al mismo tiempo, realizar encuentros 1-on-1 en áreas comunes expone temas delicados a distracciones constantes.\n\nDiseñar espacios de privacidad inmediata permite que los líderes conversen con tranquilidad sin bloquear salas grandes. Silence Duo fue concebida precisamente para ese formato: dos personas, confort acústico sobrio y cero interrupciones.\n\nSi estás proyectando nuevas zonas de encuentro para tu equipo, podemos compartirte la ficha técnica de arquitectura y evaluar qué ubicación funciona mejor en tu planta.`,
      hashtags: "No aplica",
      textoAlternativo:
        "Banner horizontal arquitectónico oscuro para boletín de nutrición B2B sobre cabinas Silence Duo.",
      datosAValidar:
        "[PENDIENTE DE VERIFICACIÓN] Validar existencia exacta del enlace a la ficha técnica de Silence Duo antes de programar el envío.",
      notaHitl:
        "Borrador generado por IA. Requiere revisión humana técnica, legal y de marca antes de su publicación final.",
    },
  },
  {
    id: "pub-10",
    dateLabel: "Mié 23/12",
    isoDate: "2026-12-23",
    topic: "Ergonomía activa en el hogar",
    channel: "TikTok / Reels",
    formatLabel: "Instagram Reel / TikTok",
    product: "General",
    brief: "«Tu home office también se piensa: tres preguntas para evaluar tu puesto».",
    audience: "Trabajadores remotos e híbridos (D2C)",
    visualAssetId: "vis-tiktok",
    generatedOutput: {
      canal: "Instagram Reel / TikTok (25s)",
      publico: "Profesionales en trabajo remoto e híbrido",
      pieza: `[00:00–00:04 | Gancho]: "Tu home office también se piensa: tres preguntas rápidas para evaluar tu puesto."\n\n[00:05–00:20 | 3 preguntas en pantalla]:\n"1. ¿Tus pies apoyan firmes y tus hombros descansan sin elevarse?\n2. ¿Tienes la pantalla a la altura natural de tu mirada?\n3. ¿Alternas tu postura cada 45 a 60 minutos?"\n\n[00:21–00:25 | Cierre]: "Pequeños ajustes cambian cómo terminas el día. ¿Cuál de los tres te falta ajustar?"`,
      hashtags: "#HomeOffice #ErgonomíaActiva #TrabajoRemoto",
      textoAlternativo:
        "Video vertical breve con tres preguntas prácticas para revisar la postura y distribución del puesto de trabajo en casa.",
      datosAValidar:
        "Verificar que los tiempos sugeridos de pausa activa se presenten como hábito general y no como prescripción médica.",
      notaHitl:
        "Borrador generado por IA. Requiere revisión humana técnica, legal y de marca antes de su publicación final.",
    },
  },
  {
    id: "pub-11",
    dateLabel: "Lun 28/12",
    isoDate: "2026-12-28",
    topic: "Checklist de evaluación de espacios",
    channel: "LinkedIn B2B",
    formatLabel: "LinkedIn B2B (PDF)",
    product: "General",
    brief:
      "Descarga la checklist de evaluación ergonómica de Taranis Black para tu próxima revisión de oficina.",
    audience: "Facility Managers, Especialistas SST y Directores de RR. HH.",
    visualAssetId: "vis-linkedin",
    generatedOutput: {
      canal: "LinkedIn B2B (Carrusel PDF)",
      publico: "Facility Managers, Responsables de Seguridad Laboral y RR. HH.",
      pieza: `Planificar mejoras de oficina para el nuevo año empieza por observar con criterio técnico.\n\nPreparamos una lista de verificación práctica de Taranis Black con los puntos esenciales para relevar estaciones individuales, zonas de alternancia postural y áreas de privacidad acústica antes de tomar decisiones de compra.\n\nRecuerda: cada entorno tiene requerimientos normativos propios y requiere validación técnica presencial cuando aplica la norma NR-17.\n\nComenta o escríbenos para recibir la guía de relevamiento para tu equipo.`,
      hashtags: "#Ergonomía #Facilities #EspaciosDeTrabajo #GestiónDeOficinas",
      textoAlternativo:
        "Documento PDF descargable de evaluación ergonómica y espacial para oficinas corporativas.",
      datosAValidar:
        "[PENDIENTE DE VERIFICACIÓN] Adjuntar archivo PDF final revisado por el Especialista en Ergonomía y verificar que el formulario de descarga pida consentimiento LGPD / Ley 25.326.",
      notaHitl:
        "Borrador generado por IA. Requiere revisión humana técnica, legal y de marca antes de su publicación final.",
    },
  },
  {
    id: "pub-12",
    dateLabel: "Mié 30/12",
    isoDate: "2026-12-30",
    topic: "Cierre de campaña: conversemos",
    channel: "Email Marketing",
    formatLabel: "Correo + LinkedIn",
    product: "General",
    brief: "«¿Revisando los espacios de tu empresa? Conversemos sobre lo que necesita tu equipo».",
    audience: "Decisores B2B y contactos estratégicos",
    visualAssetId: "vis-email",
    generatedOutput: {
      canal: "Correo + LinkedIn B2B",
      publico: "Decisores B2B (CEOs, CFOs, RR. HH., Facilities y Arquitectura)",
      pieza: `ASUNTO: Cerramos el año pensando cómo trabaja tu equipo en 2027\n\nHola [Nombre],\n\nDurante diciembre recorrimos tres pilares concretos de la ergonomía activa: cómo se sientan y se mueven las personas, cómo alternar posturas sin perder ritmo y cómo proteger la concentración en oficinas abiertas.\n\nEn Taranis Black creemos que cada organización merece un espacio diseñado a medida de sus tareas reales, combinando rigor técnico y simplicidad.\n\n¿Revisando los espacios de tu empresa para el próximo año? Conversemos sobre lo que necesita tu equipo.`,
      hashtags: "#Ergonomía #EspaciosDeTrabajo #TaranisBlack",
      textoAlternativo:
        "Cierre de campaña de diciembre con estética corporativa sobria y llamada a la acción consultiva.",
      datosAValidar: "Ninguno.",
      notaHitl:
        "Borrador generado por IA. Requiere revisión humana técnica, legal y de marca antes de su publicación final.",
    },
  },
];

export const VISUAL_PROMPTS: VisualPromptPreset[] = [
  {
    id: "vis-linkedin",
    title: "PROMPT 1 — LinkedIn B2B (Oficina Ejecutiva)",
    channel: "LinkedIn B2B",
    ratio: "16:9",
    aspectClass: "aspect-video",
    imagePath: "/images/img_01_oficina_linkedin.jpg",
    filenameRef: "img_01_oficina_linkedin.png",
    usage: "Imagen principal para artículos en LinkedIn y encabezados de campañas B2B.",
    negativeSpaceZone: "left",
    sampleOverlayTitle: "Ergonomía activa para equipos en expansión",
    sampleOverlaySubtitle: "Personas, tareas y entorno evaluados con criterio técnico.",
    promptEs:
      "Fotografía editorial de una oficina corporativa contemporánea, arquitectura minimalista, paleta oscura y neutra, iluminación natural lateral, composición horizontal sobria con espacio negativo para texto. Sin marcas, logotipos ni productos reconocibles; acabado profesional y realista, 8k resolution.",
    promptEn:
      "Editorial photograph of a contemporary corporate office, minimalist architecture, dark neutral color palette, lateral natural window light, subtle horizontal composition with ample negative space for typography. Clean aesthetics, no logos, no text, photorealistic, 8k resolution, Architectural Digest style --ar 16:9 --style raw",
  },
  {
    id: "vis-instagram",
    title: "PROMPT 2 — Carrusel de Instagram (Fondo Vertical)",
    channel: "Instagram Carrusel",
    ratio: "4:5",
    aspectClass: "aspect-[4/5]",
    imagePath: "/images/img_02_fondo_carrusel.jpg",
    filenameRef: "img_02_fondo_carrusel.png",
    usage: "Fondos neutros para superponer texto de diapositivas en carruseles de Instagram.",
    negativeSpaceZone: "center",
    sampleOverlayTitle: "Una jornada no es una sola postura",
    sampleOverlaySubtitle: "El trabajo cambia a lo largo del día.",
    promptEs:
      "Interior de oficina moderna en tonos carbón y gris, diseño minimalista, luz suave, encuadre vertical 4:5 con amplio espacio vacío central para texto. Sin logotipos, palabras ni elementos distractores; estética sobria y realista.",
    promptEn:
      "Modern office interior in charcoal and gray tones, minimalist Scandinavian furniture design, soft diffused lighting, vertical framing with wide empty central space for text overlay. Neutral backdrop, high-end corporate feel, photorealistic --ar 4:5 --v 6.0",
  },
  {
    id: "vis-tiktok",
    title: "PROMPT 3 — TikTok & Reels (Puesto Ergonómico)",
    channel: "TikTok / Reels",
    ratio: "1:1",
    aspectClass: "aspect-square",
    imagePath: "/images/img_03_escena_puesto.jpg",
    filenameRef: "img_03_escena_puesto.png",
    usage: "Portadas de video, miniaturas y fondos conceptuales sobre alternancia postural.",
    negativeSpaceZone: "top",
    sampleOverlayTitle: "Sube, baja, respira",
    sampleOverlaySubtitle: "La alternancia postural en 10 segundos.",
    promptEs:
      "Escena conceptual de un puesto de trabajo contemporáneo, líneas arquitectónicas sencillas, luz cálida tenue y tonos oscuros, encuadre cuadrado 1:1 equilibrado. Estética premium, sin logotipos ni productos específicos.",
    promptEn:
      "Conceptual scene of an ergonomic workstation, clean architectural lines, subtle warm ambient lighting combined with dark moody tones, balanced 1:1 square ratio framing. Professional layout, no visible branding or text --ar 1:1",
  },
  {
    id: "vis-email",
    title: "PROMPT 4 — Email Marketing & Header de Blog",
    channel: "Email Marketing",
    ratio: "16:9",
    aspectClass: "aspect-video",
    imagePath: "/images/img_04_fondo_email.jpg",
    filenameRef: "img_04_fondo_email.png",
    usage: "Encabezados de boletines B2B y banners principales del blog de Taranis Black.",
    negativeSpaceZone: "left",
    sampleOverlayTitle: "Espacios de privacidad inmediata",
    sampleOverlaySubtitle: "Silence Duo — Reuniones 1-on-1 sin interrupciones.",
    promptEs:
      "Fondo horizontal 16:9 de un entorno corporativo minimalista y sofisticado, colores oscuros neutros, luz suave y espacio negativo lateral. Fotografía realista, sin texto ni marcas.",
    promptEn:
      "Ultra-wide horizontal background of a sophisticated corporate environment, deep dark charcoal tones, subtle accent lighting, large empty side panel area for banner copy. Professional studio photograph --ar 16:9",
  },
];

export const VISUAL_HITL_CHECKLIST = [
  {
    id: "fidelity",
    title: "Fidelidad de Producto",
    description:
      "¿La imagen representa un fondo arquitectónico o concepto y NO un producto falso intentando suplantar ErgoPro, SmartDesk o Silence?",
  },
  {
    id: "no-text",
    title: "Ausencia de Texto Alucinado",
    description:
      "¿La imagen está limpia de palabras inventadas, caracteres deformes o marcas de agua generadas por el modelo?",
  },
  {
    id: "negative-space",
    title: "Espacio Negativo y Legibilidad",
    description:
      "¿Existe suficiente contraste y superficie limpia para ubicar la tipografía institucional de Taranis Black?",
  },
  {
    id: "diversity",
    title: "Diversidad e Inclusión",
    description:
      "En caso de figurar personas, ¿cumple con la representación ética e inclusiva definida por la marca?",
  },
];

export const TRIAGE_SCENARIOS: TriageScenario[] = [
  {
    id: "triage-1",
    senderHandle: "Martín L. — Dir. Facilities (Empresa 240 pers.)",
    platform: "LinkedIn DM",
    receivedAgo: "Hace 2 min",
    incomingMessage:
      "Hola, estamos renovando 3 pisos de oficinas en Buenos Aires y evaluamos unas 85 sillas ErgoPro más 20 escritorios regulables SmartDesk para Q1. ¿Pueden enviarnos presupuesto corporativo?",
    classification: {
      intent: "Lead Corporativo B2B (> USD 10.000)",
      priority: "Alta (Derivación Comercial)",
      score: 96,
      hasPiiAlert: false,
      targetSla: "< 15 min (Derivación inmediata)",
      recommendedAction:
        "Asignar a Ejecutivo B2B Senior en CRM, mantener cotización > USD 10.000 bajo cierre humano obligatorio y solicitar consentimiento antes de agendar contacto.",
      requiresConsentBeforeCrm: true,
      draftReply:
        "Hola Martín, muchas gracias por escribirnos. Con gusto coordinamos una evaluación para sus 3 pisos (85 puestos ErgoPro y 20 SmartDesk). Para asignarte a un especialista corporativo y preparar una propuesta técnica acorde al espacio, ¿nos confirmas si autorizas registrar tu contacto corporativo en nuestro sistema comercial?",
    },
  },
  {
    id: "triage-2",
    senderHandle: "@camila.ux",
    platform: "Instagram DM",
    receivedAgo: "Hace 4 min",
    incomingMessage:
      "Hola! Estoy armando mi estudio en casa y quería saber cuántos años de garantía tiene la ErgoPro y si hacen envíos a Córdoba.",
    classification: {
      intent: "Consulta D2C / Garantía",
      priority: "Media (Respuesta Rápida)",
      score: 74,
      hasPiiAlert: false,
      targetSla: "< 15 min (Respuesta automática + revisión HITL)",
      recommendedAction:
        "Responder con rango de garantía general (3–5 años según ficha oficial) verificando cobertura exacta del modelo ErgoPro y consultar código postal sin pedir datos sensibles innecesarios.",
      requiresConsentBeforeCrm: false,
      draftReply:
        "Hola Camila, gracias por tu consulta. Nuestras líneas cuentan con garantías de 3 a 5 años según el modelo [VERIFICAR cobertura exacta de ErgoPro en ficha vigente] y realizamos envíos programados. Si nos indicas tu zona aproximada (sin datos personales todavía), te confirmamos plazos y disponibilidad.",
    },
  },
  {
    id: "triage-3",
    senderHandle: "Ing. Roberto Paz — Seguridad e Higiene",
    platform: "Formulario Web",
    receivedAgo: "Hace 6 min",
    incomingMessage:
      "Necesito confirmar por escrito si la silla ErgoPro y las cabinas Silence cumplen automáticamente con la norma NR-17 y la ISO 23351-1 para una auditoría interna.",
    classification: {
      intent: "Consulta Técnica NR-17",
      priority: "Revisión Legal / Técnica",
      score: 88,
      hasPiiAlert: false,
      targetSla: "< 15 min (Acuse rápido + escala a Especialista SST)",
      recommendedAction:
        "BLOQUEO HITL: Prohibido afirmar cumplimiento automático normativo. Derivar al Especialista en Ergonomía / Seguridad Laboral del Comité para envío de documentación oficial.",
      requiresConsentBeforeCrm: false,
      draftReply:
        "Hola Roberto, gracias por la consulta técnica. El cumplimiento de la norma NR-17 depende tanto del equipamiento como de la evaluación ergonómica integral del puesto en sitio. Ya derivamos tu pedido a nuestro Especialista en Ergonomía para compartirte la documentación técnica oficial de ErgoPro y los reportes vigentes de Silence [VERIFICAR adjuntos ISO 23351-1].",
    },
  },
  {
    id: "triage-4",
    senderHandle: "Lucas Fernández",
    platform: "Instagram DM",
    receivedAgo: "Hace 1 min",
    incomingMessage:
      "Hola, quiero cotización urgente para 12 cabinas Silence. Mi celular es +54 9 11 5555-8821 y mi mail lfernandez@empresaejemplo.com, llámenme hoy.",
    classification: {
      intent: "Lead Corporativo B2B (> USD 10.000)",
      priority: "Alta (Derivación Comercial)",
      score: 94,
      hasPiiAlert: true,
      piiDetails: "Detectado teléfono (+54 9 11...) y correo electrónico personal/corporativo.",
      targetSla: "< 15 min (Anonimizar historial + pedir consentimiento LGPD / Ley 25.326)",
      recommendedAction:
        "ALERTA LGPD / LEY 25.326: Anonimizar teléfono y email antes de analítica en LLM externo. Solicitar consentimiento explícito antes de guardar datos en CRM y derivar a B2B.",
      requiresConsentBeforeCrm: true,
      draftReply:
        "Hola Lucas, gracias por tu interés en 12 cabinas Silence. Antes de derivar tus datos de contacto a nuestro equipo comercial B2B y registrarlos en nuestro CRM conforme a la Ley 25.326 / LGPD, ¿nos confirmas tu consentimiento expreso para contactarte por esa vía?",
    },
  },
];

export const GOVERNANCE_DATA = {
  permitted: [
    "Utilizar herramientas corporativas aprobadas con cláusulas de privacidad activadas para ideación, borradores y prototipado visual.",
    "Alimentar los asistentes exclusivamente con documentos públicos o aprobados internamente (Catálogo, Artículo-Semilla, Manual de Tono).",
    "Declarar transparencia explícita ante el público cuando se usen avatares o voces sintéticas.",
  ],
  prohibited: [
    "Ingresar en herramientas públicas datos personales de clientes, leads B2B, salarios o listas de precios confidenciales.",
    "Publicar cualquier texto, dato clínico/ergonómico o imagen generada por IA sin aprobación humana explícita (prohibido copiar y pegar directo).",
    "Generar comparaciones engañosas contra competidores o fabricar certificaciones médicas/ABERGO/ISO inexistentes.",
    "Usar obras protegidas por derechos de autor o marcas registradas en prompts visuales sin licencia comercial.",
  ],
  committee: [
    { role: "Líder de Marketing y Contenidos", responsibility: "Calidad de marca, consistencia verbal y visual." },
    { role: "Especialista en Ergonomía / SST", responsibility: "Rigor técnico y cumplimiento normativo NR-17." },
    { role: "Encargado de Protección de Datos (DPO / Legal)", responsibility: "Cumplimiento LGPD (Brasil) y Ley 25.326 (Argentina)." },
    { role: "Líder de TI / Operaciones", responsibility: "Control de accesos, licencias y seguridad informática." },
  ],
  audits: [
    {
      cadence: "Auditoría Operativa Semanal",
      detail: "Revisión muestral del 20% de las publicaciones y respuestas automatizadas por el Líder de Marketing.",
    },
    {
      cadence: "Auditoría Integral Trimestral",
      detail: "Evaluación formal del Comité sobre seguridad de datos, sesgos visuales, vigencia de licencias y ROI.",
    },
  ],
  hitlSteps: [
    "1. Borrador IA",
    "2. Filtro Técnico NR-17 / Precios",
    "3. Filtro Legal LGPD",
    "4. Aprobación Humana",
    "5. Publicación",
  ],
};
