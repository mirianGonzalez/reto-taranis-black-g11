# 🚀 Reto Taranis Black — IA para Marketing y Contenidos (Ruta 2) | Alura & Oracle Next Education (ONE)

> **Solución al Challenge G11 — AI for Business**  
> *Estrategia multicanal, automatización de contenidos y dirección visual mediante Inteligencia Artificial Generativa.*

---

## 📌 Visión General del Proyecto
En una empresa en acelerado crecimiento (35% anual / USD 48M de facturación) con un equipo reducido de marketing (4 integrantes), surgió la necesidad de escalar la producción de contenidos sin perder la consistencia en el tono de voz de marca ni la calidad estética, además de reducir los tiempos de respuesta en redes sociales (< 15 minutos).

Este repositorio reúne la arquitectura estratégica y práctica implementada para resolver dicho desafío mediante la integración de **IA Generativa Multicanal**, **Dirección Visual In-House** y un esquema de supervisión humana **Human-in-the-Loop (HITL)**.

---

## 💡 Objetivo Personal y Proceso de Pensamiento

### ¿Por qué lo hice así?
Decidí abordar el problema utilizando un marco estructurado de **AI Canvas Estratégico** y una **Matriz de Esfuerzo vs. Impacto**. En lugar de aplicar herramientas de IA de forma aislada, diseñé un sistema escalable donde la IA actúa como un copiloto de productividad que libera **128 horas mensuales** al equipo, automatizando tareas mecánicas pero manteniendo el rigor técnico y legal bajo gobernanza humana.

### Enfoque y Metodología
* **Asistente Multicanal de Identidad Verbal (CU1):** Configuración de un modelo de lenguaje personalizado (Custom GPT / Gem) entrenado con el Manual de Tono de Voz (pilares: *Científico, Empático, Sofisticado y Sencillo*) y documentación técnica (Norma NR-17 y artículos sobre ergonomía activa).
* **Estudio de Dirección Visual In-House (CU2):** Creación de una biblioteca de *prompts maestros* para la generación de escenografías y fondos minimalistas sobrios en modelos de difusión, eliminando el cuello de botella con diseñadores externos.
* **Triaje Inteligente con HITL (CU3):** Clasificación automática de consultas en redes sociales para agilizar la atención y derivar prospectos B2B corporativos a ejecutivos comerciales.

### Aprendizaje Principal
Mi principal objetivo con este reto era dominar la **ingeniería de prompts contextuales y estructurados para marketing B2B/D2C** y poner a prueba mi capacidad para **diseñar políticas de gobernanza, ética y cumplimiento (LGPD / Ley 25.326)** aplicadas al uso corporativo de la IA.

### Dificultades Técnicas y Soluciones
* **Desafío:** Evitar las alucinaciones del modelo en especificaciones técnicas médicas/ergonómicas (NR-17) y mantener la fidelidad visual de los productos reales (como la silla ErgoPro o SmartDesk).
* **Solución:** Implementé reglas estrictas de *Zero Data Retention*, etiquetas obligatorias `[VERIFICAR]` para datos no comprobados en el prompt del sistema y una lista de verificación (*checklist*) previa a la publicación supervisada por especialistas humanos.

---

## 🛠️ Tecnologías y Herramientas Utilizadas

* **Modelos de Lenguaje & IA Generativa:** ChatGPT (Custom GPT), Gemini (Gems), DeepSeek.
* **Generación & Prototipado Visual / Audiovisual:** DeeVid AI, NightCafe.
* **Análisis Estratégico & Gestión:** AI Canvas Estratégico, Matriz Esfuerzo vs. Impacto, Calendario Editorial Multicanal.
* **Entorno de Desarrollo & Documentación:** Visual Studio Code, Markdown, Google Drive.
* **Marcos Regulatorios & Normativos:** LGPD (Brasil), Ley 25.326 (Argentina), Norma NR-17 / ABERGO / ISO 23351-1.

---

## 📁 Estructura del Repositorio

```text
├── /prompts
│   ├── asistente_multicanal.md     # System prompt y reglas de salida del Gem/GPT
│   └── direccion_visual.md         # Prompts maestros para generación de imágenes
├── /estrategia
│   ├── ai_canvas.md                # AI Canvas Estratégico de Taranis Black
│   └── gobernanza_y_politicas.md   # Política de IA Responsable y mitigación LGPD
├── /calendario
│   └── calendario_diciembre_2026.md # Planificación editorial de 12 publicaciones
└── README.md                        # Descripción general de la solución
```

---

## ⚙️ Cómo Explorar este Proyecto

1. **Revisar la configuración del Asistente:** Consulta `/prompts/asistente_multicanal.md` para ver la arquitectura de instrucciones empleada en el Gem / Custom GPT.
2. **Explorar el AI Canvas:** En `/estrategia/ai_canvas.md` se encuentra la matriz de casos de uso y el cálculo de ROI proyectado (>320% en 90 días).
3. **Analizar los Prompts Visuales:** En `/prompts/direccion_visual.md` están los parámetros de iluminación y composición utilizados para generar assets en DeeVid AI / NightCafe.

---

## 🔒 Créditos y Aclaraciones de Propiedad Intelectual

* **Aclaración:** El enunciado original de este reto y los materiales base son propiedad de **Alura / Oracle Next Education (ONE)** y no se incluyen en este repositorio por respeto a sus términos de uso. En este espacio solo se presenta mi solución, código original, arquitectura de prompts y análisis.
* **Agradecimientos:** Agradezco a **Alura** y a **Oracle Next Education (ONE)** por la oportunidad de aprendizaje y por el desarrollo de este reto práctico en el programa *AI for Business*.

---

*Proyecto desarrollado por Mirian Yolanda Gonzalez — Grupo 11 (ONE)*
