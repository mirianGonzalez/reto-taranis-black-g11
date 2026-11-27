#  Guía de Dirección Visual y Prompts Maestros con IA

> **Caso de Uso 2 (CU2) — AI Canvas Taranis Black**  
> *Librería de prompts estandarizados para prototipado gráfico, generación de escenografías in-house y desarrollo de activos visuales en herramientas generativas (DeeVid AI, NightCafe, Midjourney).*

---

##  Criterios Generales de Dirección de Arte

Para preservar la estética premium y sobria de Taranis Black sin incurrir en alucinaciones visuales ni violar derechos de marca, todas las generaciones deben regirse por los siguientes parámetros:

* **Estética:** Minimalista contemporánea, arquitectónica y corporativa sobria [34].
* **Paleta de Colores:** Carbón profundo, gris neutro, blanco cálido y tonos de madera noble [34].
* **Iluminación:** Luz natural difusa y lateral, iluminación ambiental tenue y limpia [34].
* **Composición:** Presencia obligatoria de **espacio negativo** (zonas limpias de textura uniforme) para la superposición posterior de marcas de agua, logotipos y tipografía corporativa [34].
* **Restricción de Elementos Inventados:** **Sin texto renderizado por el modelo**, sin logotipos ficticios ni artefactos visuales incongruentes [34].

---

##  Prompts Maestros por Canal y Formato

### PROMPT 1 — LinkedIn B2B (Fondo para Oficina Ejecutiva)
* **Formato:** Horizontal 16:9
* **Uso:** Imagen principal para publicaciones de artículos en LinkedIn y encabezados de campañas de prensa.
* **Prompt Maestro (Español):**
  ```text
  Fotografía editorial de una oficina corporativa contemporánea, arquitectura minimalista, paleta oscura y neutra, iluminación natural lateral, composición horizontal sobria con espacio negativo para texto. Sin marcas, logotipos ni productos reconocibles; acabado profesional y realista, 8k resolution.
  ```
* **Prompt Maestro (Inglés / Midjourney / Stable Diffusion):**
  ```text
  Editorial photograph of a contemporary corporate office, minimalist architecture, dark neutral color palette, lateral natural window light, subtle horizontal composition with ample negative space for typography. Clean aesthetics, no logos, no text, photorealistic, 8k resolution, Architectural Digest style --ar 16:9 --style raw
  ```
* **Archivo resultante en repositorio:** `img_01_oficina_linkedin.png` [36]

---

### PROMPT 2 — Carrusel de Instagram (Fondo Vertical con Espacio Negativo)
* **Formato:** Vertical 4:5 (o 9:16 para Stories)
* **Uso:** Fondos neutros para superponer texto informativo de diapositivas en carruseles de Instagram.
* **Prompt Maestro (Español):**
  ```text
  Interior de oficina moderna en tonos carbón y gris, diseño minimalista, luz suave, encuadre vertical 4:5 con amplio espacio vacío central para texto. Sin logotipos, palabras ni elementos distractores; estética sobria y realista.
  ```
* **Prompt Maestro (Inglés / Midjourney / Stable Diffusion):**
  ```text
  Modern office interior in charcoal and gray tones, minimalist Scandinavian furniture design, soft diffused lighting, vertical framing with wide empty central space for text overlay. Neutral backdrop, high-end corporate feel, photorealistic --ar 4:5 --v 6.0
  ```
* **Archivo resultante en repositorio:** `img_02_fondo_carrusel.png` [36]

---

### PROMPT 3 — TikTok & Instagram Reels (Puesto de Trabajo Ergonomico)
* **Formato:** Cuadrado 1:1 / Vertical 9:16
* **Uso:** Portadas de video, miniaturas y fondos conceptuales para guiones de TikTok sobre alternancia postural.
* **Prompt Maestro (Español):**
  ```text
  Escena conceptual de un puesto de trabajo contemporáneo, líneas arquitectónicas sencillas, luz cálida tenue y tonos oscuros, encuadre cuadrado 1:1 equilibrado. Estética premium, sin logotipos ni productos específicos.
  ```
* **Prompt Maestro (Inglés / Midjourney / Stable Diffusion):**
  ```text
  Conceptual scene of a ergonomic workstation, clean architectural lines, subtle warm ambient lighting combined with dark moody tones, balanced 1:1 square ratio framing. Professional layout, no visible branding or text --ar 1:1
  ```
* **Archivo resultante en repositorio:** `img_03_escena_puesto.png` [36]

---

### PROMPT 4 — Email Marketing & Header de Blog (Banner Horizontal)
* **Formato:** Panorámico 16:9 (Header de correo)
* **Uso:** Encabezados de boletines de noticias B2B y banners principales del blog de Taranis Black.
* **Prompt Maestro (Español):**
  ```text
  Fondo horizontal 16:9 de un entorno corporativo minimalista y sofisticado, colores oscuros neutros, luz suave y espacio negativo lateral. Fotografía realista, sin texto ni marcas.
  ```
* **Prompt Maestro (Inglés / Midjourney / Stable Diffusion):**
  ```text
  Ultra-wide horizontal background of a sophisticated corporate environment, deep dark charcoal tones, subtle accent lighting, large empty side panel area for banner copy. Professional studio photograph --ar 16:9
  ```
* **Archivo resultante en repositorio:** `img_04_fondo_email.png` [36]

---

##  Flujo de Trabajo en Plataformas Prototipadas (DeeVid AI & NightCafe)

Durante el desarrollo del reto se evaluaron y utilizaron dos herramientas principales para la generación y composición in-house:

1. **DeeVid AI (Agente Generativo & Lienzo de Composición):**
   * Se utilizó para la maqueta y distribución de diapositivas en carruseles de Instagram y composiciones multicanal [38].
   * *Recomendación operativa:* Generar los fondos sin texto en el canvas y utilizar las capas de texto del editor para añadir los títulos corporativos en fuente vectorial legible [40, 42].
2. **NightCafe (Prototipado de Email Marketing):**
   * Se utilizó para previsualizar los encabezados y estructuras gráficas de campañas por correo electrónico [41].
   * *Modelo configurado:* Modelos de difusión de alta fidelidad fotográfica (Kling 1.0 / Flux / SDXL) [41].

---

##  Protocolo de Verificación Humana (HITL Visual)

Antes de integrar una imagen generada por IA en las piezas definitivas de Taranis Black, el especialista de diseño debe aplicar el siguiente control de calidad:

- [ ] **Fidelidad de Producto:** ¿La imagen representa un fondo o concepto y **NO** un producto falso que intente suplantar la silla ErgoPro, la mesa SmartDesk o las cabinas Silence con mecanismos erróneos? [9]
- [ ] **Ausencia de Texto Alucinado:** ¿La imagen está completamente limpia de palabras con errores de ortografía o caracteres deformes generados por la IA? [40, 42]
- [ ] **Espacio Negativo:** ¿Existe suficiente contraste y espacio limpio para ubicar la tipografía institucional de Taranis Black de forma legible? [34]
- [ ] **Diversidad e Inclusión:** En caso de figurar personas, ¿cumple con la política de inclusión y representación ética de la empresa? [17]


