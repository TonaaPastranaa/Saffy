# Planeador de Viajes — instalable en tu celular

## Qué hay en esta carpeta
- `index.html` — la app (funciona sola, sin necesidad de instalar nada para desarrollarla)
- `manifest.json` — hace que el navegador ofrezca "Instalar" / "Agregar a inicio"
- `service-worker.js` — permite que abra rápido y funcione parcialmente offline
- `icon-192.png`, `icon-512.png` — íconos de la app
- `api/plan.js` — función serverless que llama a la API de Claude de forma segura

## Por qué necesitás el paso del `api/plan.js`
El buscador de lugares/visa/clima usa la API de Claude. Por seguridad, una API
key **nunca** debe estar escrita en un archivo que se manda al navegador de la
gente (cualquiera podría copiarla y gastar tu cuota). Por eso el `index.html`
no llama a Anthropic directamente: llama a `/api/plan`, y esa función
(que corre en el servidor, no en el celular del usuario) es la que tiene la
key guardada de forma privada.

## Cómo publicarla (con Vercel, gratis, ~5 minutos)
1. Creá una cuenta en https://vercel.com (podés entrar con GitHub).
2. Subí esta carpeta completa a un repositorio de GitHub (o usá
   `vercel deploy` desde la terminal con la Vercel CLI, sin necesidad de Git).
3. En Vercel: "Add New Project" → importá el repo.
4. En "Environment Variables" agregá:
   - `ANTHROPIC_API_KEY` = tu key de https://console.anthropic.com/settings/keys
5. Deploy. Vercel te da una URL tipo `tu-app.vercel.app`.

Alternativas equivalentes: Netlify (usando "Netlify Functions" en vez de
`api/plan.js` con un ajuste menor de formato) o Cloudflare Pages.

## Cómo instalarla en el celular
1. Abrí la URL publicada desde el navegador del celular (Chrome en Android,
   Safari en iPhone).
2. Android (Chrome): tocá el menú (⋮) → "Instalar app" o "Agregar a la
   pantalla de inicio".
3. iPhone (Safari): tocá el ícono de compartir (□↑) → "Agregar a inicio".
4. Quedará como un ícono más, y abre en pantalla completa como una app nativa.

## Si solo querés ver el diseño, sin conectar la API
Podés abrir `index.html` con doble clic o arrastrándolo a un navegador: la
app carga y se ve completa, pero el botón "Planear viaje" no traerá
resultados hasta que conectes `api/plan.js` con una key real.
