#  Política de Gobernanza, Ética y Cumplimiento en IA

> **Ruta 0 & Ruta 2 — Taranis Black**  
> *Marco normativo interno para la protección de datos (LGPD / Ley 25.326), mitigación de alucinaciones y protocolo de supervisión humana (Human-in-the-Loop).*

---

##  Política Interna de Uso Responsable de IA

###  QUÉ SE PERMITE:
1. Utilizar herramientas corporativas aprobadas (cuentas empresariales con cláusulas de privacidad activadas) para ideación, redacción de borradores, adaptación multicanal y prototipado visual.
2. Alimentar los asistentes generativos exclusivamente con documentos públicos o aprobados internamente (Catálogo Oficial, Artículo-Semilla de Ergonomía Activa, Manual de Tono de Voz).
3. Declarar transparencia explícita ante el público cuando se utilicen avatares o voces sintéticas en contenidos audiovisuales.

###  QUÉ SE PROHÍBE:
1. Ingresar en herramientas públicas o sin protección de datos información personal de clientes, leads B2B, salarios, datos financieros no públicos o listas de precios confidenciales con descuentos especiales.
2. Publicar cualquier texto, dato clínico/ergonómico o imagen generada por IA sin revisión y aprobación humana explícita (prohibido el "copiar y pegar" directo).
3. Generar comparaciones engañosas contra competidores o fabricar testimonios/certificaciones médicas inexistentes (ej. atribuir certificaciones ABERGO o ISO 23351-1 a productos que no las posean).
4. Usar obras protegidas por derechos de autor o marcas registradas en prompts visuales sin la correspondiente licencia comercial.

---

##  Gestión de Riesgos y Protección de Datos Personales

### 1. Riesgos de Cumplimiento Legal (LGPD Brasil y Ley 25.326 Argentina)
* **Riesgo Identificado:** Vulneración de principios de finalidad, minimización y consentimiento durante el procesamiento de mensajes directos en redes y captura de prospectos.
* **Mitigación Obligatoria:**
  * Configurar plataformas en modo **Zero Data Retention** (sin entrenamiento con datos del usuario).
  * Anonimizar automáticamente cualquier historial de chat antes de su procesamiento analítico.
  * Solicitar consentimiento explícito en el bot de redes sociales antes de registrar correos o teléfonos en el CRM.

### 2. Riesgos de Sesgo y Alucinación Técnica
* **Riesgo Identificado:** Alucinaciones en especificaciones técnicas de la norma NR-17, pesos o dimensiones de la silla ErgoPro, y sesgos de representación demográfica en imágenes.
* **Mitigación Obligatoria:**
  * Directivas explícitas de diversidad e inclusión en los prompts maestros visuales.
  * Aplicación estricta de una lista de verificación (*checklist*) técnica previa a la publicación.

---

## ️ Comité de Gobernanza de IA y Plan de Auditorías

### Conformación del Comité Multidisciplinario
1. **Líder de Marketing y Contenidos:** Responsable de la calidad de marca, consistencia verbal y visual.
2. **Especialista en Ergonomía / Seguridad Laboral:** Validador del rigor técnico y normativo NR-17.
3. **Encargado de Protección de Datos (DPO / Legal):** Garante del cumplimiento LGPD y Ley 25.326.
4. **Líder de TI / Operaciones:** Encargado del control de accesos, licencias y seguridad informática.

### Frecuencia de Auditorías
* **Auditoría Operativa Semanal:** Revisión muestral del 20% de las publicaciones y respuestas automatizadas realizada por el Líder de Marketing para verificar tono y ausencia de alucinaciones.
* **Auditoría Integral Trimestral:** Evaluación formal por parte del Comité de Gobernanza sobre seguridad de datos, sesgos visuales, vigencia de licencias y ROI de las herramientas de IA.

---

##  Protocolo Mandatorio Human-in-the-Loop (HITL)

```text
[Borrador IA] ➔ [Filtro Técnico NR-17 / Precios] ➔ [Filtro Legal LGPD] ➔ [Aprobación Humana] ➔ [Publicación]
```
Cada contenido generado por el Asistente Multicanal llevará adjunta la siguiente nota de control:  
`Nota HITL: Borrador generado por IA. Requiere revisión humana técnica, legal y de marca antes de su publicación final.`
