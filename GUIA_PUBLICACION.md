# Guía Rápida para Subir y Lanzar esta Web con Enlace Público

Esta aplicación web ya incluye el **Simulador Offline completo** (con las 12 piezas de Diciembre 2026, validación HITL real, Estudio Visual con las 4 imágenes base, Triaje de Redes y Gobernanza LGPD) y la pestaña opcional **"Probar con IA en vivo"** (con soporte para clave en servidor con límite diario o BYOK).

---

## 1. Probar en tu computadora (opcional)

```bash
npm install
npm run dev
```

Abre `http://localhost:3000` en tu navegador.

---

## 2. Subir el proyecto a GitHub

Ejecuta estos comandos en la carpeta del proyecto (`reto-taranis-black-g11`):

```bash
git init
git add .
git commit -m "App web interactiva Taranis Black - Reto G11"
git branch -M main
git remote add origin https://github.com/mirianGonzalez/reto-taranis-black-g11.git
git push -u origin main
```

> Nota: El archivo `.gitignore` ya protege `.env.local` para que nunca subas API keys por accidente.

---

## 3. Publicar gratis en Internet con Vercel (Enlace para compartir)

1. Crea una cuenta gratuita en [https://vercel.com](https://vercel.com) iniciando sesión con tu GitHub.
2. Haz clic en **Add New... -> Project** y selecciona el repositorio `reto-taranis-black-g11`.
3. Vercel detectará **Next.js** automáticamente. Haz clic en **Deploy**.
4. En ~1 a 2 minutos tendrás tu enlace público HTTPS listo para compartir (por ejemplo: `https://reto-taranis-black-g11.vercel.app`).

---

## 4. Activar opcionalmente el "Modo Servidor" en "Probar con IA en vivo"

Sin configurar nada, el sitio ya funciona gratis al 100% (Simulador Offline + modo BYOK donde cada visitante puede usar su propia API key).

Si además quieres que los visitantes puedan probar **sin pegar su propia clave** (usando la tuya con límite diario):

1. En Vercel, ve a tu proyecto -> **Settings -> Environment Variables**.
2. Agrega:
   * `LIVE_AI_PROVIDER` = `gemini` (o `openai`)
   * `GEMINI_API_KEY` = `tu_clave_de_google_ai_studio`
   * `LIVE_AI_DAILY_LIMIT` = `5` (máximo de pruebas por día por visitante)
3. Haz clic en **Redeploy** para aplicar las variables.
