# CuantoPesaMiMochila.com

Plataforma en español dirigida a aficionados al senderismo, trekking, Camino de Santiago y viajes de aventura.

## Características Principales
- **Calculadora Interactiva de Peso de Mochila** (`/calculadora/` y Home): registro individual en gramos por categoría, cálculo de Peso Base, Consumibles, Peso Total y % sobre peso corporal (regla biomecánica del 10%–15%), con comparador automático de alternativas más ligeras en Amazon según duración, clima y recorrido.
- **300 Guías SEO Verificadas (0% Canibalización):**
  - 160 artículos transaccionales (14 rankings, 76 análisis de modelo, 34 guías por tipo, 16 guías de marca, 20 comparativas VS) con mínimo estricto de 1,100 palabras.
  - 140 artículos informativos basados en tendencias de búsqueda en español (mínimo estricto 850 palabras, 0 imágenes).
  - Exactamente **20 imágenes WebP `< 100 KB`** (`840×560`) exclusivamente en 20 artículos transaccionales destacados del Día 1.
- **Bóveda ISR en Vercel (`revalidate = 86400`, costo $0):** 60 artículos (20%) activos desde el Día 1 y 240 artículos (80%) en bóveda liberándose automáticamente a 2 artículos/día durante 120 días (20% mensual).
- **Monetización Amazon Afiliados + AdSense:** Enlaces geolocalizados con `rel="nofollow sponsored"` (`charlielingan-21` España / `charlielingan-20` USA y Latinoamérica) y Google AdSense Auto Ads (`ca-pub-1070738569472471`).
- **Chat Online en Español (`gpt-4o-mini`):** Conectado a Supabase (`cuantopesamimochila-chat`) y administrable desde `charlielingan.com/admin`.

## Scripts Útiles
- `npm run build` — Compilación de producción Next.js 16 (Turbopack)
- `node scripts/validate-seo-plan.mjs` — Auditoría anti-canibalización y calendario ISR
- `node scripts/validate-articles.mjs` — Validación SEO, extensión y enlaces de los 300 artículos
- `node scripts/audit-site.mjs` — Auditoría integral de archivos, imágenes, legal y bundle cliente
- `node scripts/manage_vault.mjs status` — Estado en tiempo real de la bóveda ISR

Propiedad de **CARLOS EDEN LINGAN BORJA** (Lima, Peru · info@charlielingan.com).
