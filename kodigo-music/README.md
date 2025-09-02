# Kodigo Music — SPA con React (Vite)

Inspirada en Spotify, Deezer y Apple Music.

## Requisitos cubiertos
- ✅ **SPA responsive** con diseño moderno.
- ✅ **React Router v6** con **4 rutas**: `/`, `/library`, `/album/:id`, `/auth`.
- ✅ **Manejo de estado** con `Context API` (Player: play/pause/next/prev simulado).
- ✅ **Formulario** de autenticación validado con **react-hook-form** (email, contraseña, displayName).
- ✅ **Componentizado**: NavBar, PlayerBar, Card, etc.
- ✅ Lista para **deploy** (Vercel/Netlify/GitHub Pages).

## Ejecutar localmente
```bash
npm install
npm run dev
```
Abre el enlace que te muestra Vite (por defecto http://localhost:5173).

## Deploy rápido (Vercel)
1. Crea un repo en GitHub y sube el proyecto.
2. Ve a https://vercel.com -> New Project -> Importa el repo.
3. Framework: **Vite** | Build command: `npm run build` | Output: `dist/`.
4. Deploy. Obtendrás un dominio público.

## Deploy (Netlify)
1. En https://app.netlify.com -> Add New Site -> Import from Git.
2. Build: `npm run build` | Publish directory: `dist`.
3. Netlify creará un dominio *.netlify.app.

## Deploy (GitHub Pages)
1. `npm run build`
2. Sube la carpeta `dist/` a **gh-pages** o usa la acción de GitHub Pages.
3. Habilita Pages en Settings -> Pages -> **/ (root)**.

---

> Nota: La reproducción de audio está **simulada** (sin archivos MP3). El enfoque es UI/UX, rutas, estado y validaciones.
