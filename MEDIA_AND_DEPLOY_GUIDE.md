# Guía de Videos (Google Flow / Veo), Personalización y Despliegue en Cloudflare Pages

## 1. Cómo personalizar tus datos en 5 minutos
Todo tu contenido bilingüe (nombre, bio, métricas, experiencia, stack, proyectos y enlaces) vive en un solo archivo tipado:
- **`src/data/profile.ts`**

Para cambiar la paleta por defecto entre las 3 opciones WCAG 2.0 AAA ya configuradas:
- Cambia `defaultPalette` en `src/data/profile.ts` a:
  - `'crimson-midnight'` (Azul muy oscuro, acero, rojo borgoña sobrio y dorado — **actual**)
  - `'obsidian-champagne'` (Azul oscuro, negro, dorado champán y azul verdoso)
  - `'volcanic-forge'` (Negro carbón, gris basalto, terracota sobrio y dorado)
- También puedes probarlas en vivo dentro de la web presionando **`Ctrl + K`** (o `Cmd + K`).

Coloca tus CV en PDF en:
- `public/cv-es.pdf`
- `public/cv-en.pdf`

---

## 2. Prompts exactos para generar tus videos en Google Flow (Veo)
El portafolio ya está programado para detectar y reproducir videos en segundo plano con **parallax en capas** en cuanto los coloques en `public/videos/`. Si no existen, el diseño sigue luciendo impecable con los fondos arquitectónicos y las imágenes generadas.

### Video 1 — Fondo Atmosférico del Hero
- **Ruta destino:** `public/videos/hero-ambient.mp4`
- **Duración ideal:** 6–8 segundos (seamless loop), 16:9, movimiento muy lento y elegante.
- **Prompt para Google Flow:**
  > Ultra-minimalist architectural motion backdrop, slow seamless camera drift across dark midnight navy obsidian glass planes and brushed gunmetal structures (#070B14). Hairline champagne-gold light rays (#ECC882) and subtle, restrained deep burgundy volumetric refraction (#7C1D2E) gently glide along geometric edges. Calm, serene, luxury-tech mood, slow motion, no people, no text, no neon cyberpunk clutter, shallow depth of field, 4k photorealistic 3D studio lighting.

### Video 2 — Ventana Cinemática Expansiva (Sección Aperture Parallax)
- **Ruta destino:** `public/videos/showcase-reel.mp4`
- **Duración ideal:** 6–8 segundos (seamless loop), 16:9, cámara avanzando suavemente en profundidad.
- **Prompt para Google Flow:**
  > Cinematic slow dolly forward through a futuristic minimalist obsidian and brushed-titanium architectural corridor in deep midnight navy (#070B14). Soft volumetric ribbons of warm champagne gold (#ECC882), muted royal amethyst (#B6A6E8), and restrained deep burgundy light (#7C1D2E) drift slowly across dark glass depth planes. Serene luxury engineering atmosphere, ultra-clean studio lighting, subtle depth of field, seamless slow-motion loop, no text, no people, no neon clutter.

### Video 3 — Loop para Tarjeta de Proyecto Seguridad / Criptografía (Cryptomedic)
- **Ruta destino:** `public/videos/project-ai-ops.mp4`
- **Duración ideal:** 5–6 segundos, 16:9.
- **Prompt para Google Flow:**
  > Smooth macro slow-motion orbit around a precision dark titanium scientific instrument housing a delicate floating champagne-gold neural mesh and translucent optical prisms on a pure deep midnight navy background (#070B14). A single muted deep burgundy light beam passes calmly through the crystal core. Museum-grade industrial design, ultra-clean dark luxury engineering aesthetic, no text, no HUD gibberish, seamless subtle loop.

### Compresión recomendada (para mantener Lighthouse 95–100)
Después de descargar el MP4 de Google Flow, comprímelo a **< 3 MB** sin audio usando `ffmpeg`:
```bash
ffmpeg -i hero-raw.mp4 -an -vcodec libx264 -crf 26 -preset slow -movflags +faststart -vf "scale=1600:-2,fps=24" public/videos/hero-ambient.mp4
```

---

## 3. Despliegue gratis en Cloudflare Pages (Guía primera vez)
No necesitas tarjeta de crédito ni configurar servidores. Solo sigue estos pasos:
1. Crea tu cuenta gratuita en **https://dash.cloudflare.com** (puedes registrarte con tu correo o GitHub).
2. Sube esta carpeta a un repositorio en tu cuenta de GitHub (`https://github.com/IgnisMT`).
3. En el panel de Cloudflare entra a **Workers & Pages** → **Create** → pestaña **Pages** → **Connect to Git**:
   - Autoriza el acceso a tu repositorio del portafolio.
   - **Framework preset:** `Astro`
   - **Build command:** `pnpm build` (o `npm run build`)
   - **Build output directory:** `dist`
4. Haz clic en **Save and Deploy**. En menos de 1 minuto tendrás una URL HTTPS gratis (`https://tu-proyecto.pages.dev`) que se actualiza automáticamente cada vez que hagas `git push`.
5. Los headers de seguridad y caché inmutable (`public/_headers`) ya vienen listos.
6. *(Opcional)* Si compras un dominio propio (ej. `michaeltenorio.dev`), lo conectas gratis en la pestaña **Custom domains** y actualizas `site` en `astro.config.mjs`.
