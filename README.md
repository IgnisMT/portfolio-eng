# Portfolio — Ingeniería Informática (Astro 5 + GSAP + Lenis + WCAG 2.0 AAA)

Portafolio profesional bilingüe (**ES / EN**) optimizado para **Cloudflare Pages**, construido con arquitectura de islas (Astro 5 + React), Tailwind CSS v4, GSAP ScrollTrigger y Lenis.

## Características destacadas
- **Paleta WCAG 2.0 AAA verificada (`>= 7.0:1`)** en modo oscuro y modo claro con **Crimson Midnight** por defecto, más presets listos para comparar en vivo (`Ctrl + K`): *Obsidian & Champagne* y *Volcanic Forge*.
- **Parallax creativo en capas:** Hero en 3 planos con inclinación óptica por puntero, bandas cinéticas opuestas, apertura óptica en tarjetas de proyecto, despiece 3D de arquitectura en 4 capas, timeline con marcas de agua de profundidad y cordillera multicapa de Costa Rica.
- **Microinteracciones y accesibilidad:** Transiciones de tema radiales con View Transitions API, paleta de comandos `Ctrl + K`, hora local en vivo de Costa Rica (`CST · UTC-6`), copiado de correo en 1 clic con toast ARIA, respeto completo por `prefers-reduced-motion`.
- **Listo para videos de Google Flow (Veo):** Consulta [MEDIA_AND_DEPLOY_GUIDE.md](./MEDIA_AND_DEPLOY_GUIDE.md).

## Comandos
```bash
pnpm dev         # Servidor local de desarrollo
pnpm build       # Build estático optimizado en ./dist (Cloudflare Pages)
pnpm preview     # Previsualizar el build de producción
pnpm check       # Verificación estricta de TypeScript y Astro
pnpm audit:wcag  # Auditoría matemática de contraste WCAG 2.0 AAA
```

## Personalización rápida
Edita tus datos reales, experiencia, proyectos y enlaces en **`src/data/profile.ts`**.
