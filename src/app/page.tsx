import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import HeroBackpackStage from "@/components/home/HeroBackpackStage";
import CurvedMarqueeDivider from "@/components/home/CurvedMarqueeDivider";
import BackpackWeightCalculator from "@/components/BackpackWeightCalculator";
import StickyBackpackScrollSection from "@/components/home/StickyBackpackScrollSection";
import RouteWeightLineupShowcase from "@/components/home/RouteWeightLineupShowcase";
import AmazonHomeShowcase from "@/components/home/AmazonHomeShowcase";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Calculadora de Peso de Mochila y Equipamiento Ultraligero`,
  description:
    "Calcula gramo a gramo cuánto pesa tu mochila de senderismo, trekking o Camino de Santiago. Compara mochilas Osprey, Deuter, Naturehike, The North Face, sacos, tiendas y filtros en Amazon.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Calculadora de Peso de Mochila y Comparativas Ultraligeras`,
    description:
      "Plataforma en español para senderistas y viajeros de aventura: calculadora interactiva de peso base, guías por ruta y comparativas de equipo real en Amazon.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Cuánto debe pesar una mochila de senderismo según mi peso corporal?",
    a: "La regla biomecánica más fiable indica no superar el 10% de tu peso corporal en el Camino de Santiago, rutas de 1 día o travesías con albergues/refugios (por ejemplo, 7 kg máximos si pesas 70 kg). En trekking autónomo con tienda de campaña, saco y cocina, el límite seguro sube al 15% (idealmente nunca más de 12–14 kg totales).",
  },
  {
    q: "¿Qué es el Peso Base (Base Weight) en el trekking ultraligero?",
    a: "El Peso Base suma todo lo que va dentro de tu mochila excepto consumibles (agua, comida y combustible) y la ropa que llevas puesta. Se considera Ultralight (UL) un peso base inferior a 4.5 kg, Lightweight entre 4.5 y 8 kg, y tradicional por encima de 9 kg.",
  },
  {
    q: "¿Qué capacidad en litros conviene para el Camino de Santiago frente a acampada autónoma?",
    a: "Para el Camino de Santiago o travesías de refugio en refugio basta con 32 a 40 litros (Osprey Stratos 36, Deuter Futura 32). Una mochila de 60L solo te tentará a meter ropa innecesaria. En cambio, para acampada autónoma con tienda, esterilla, saco y comida para 4–7 días necesitarás entre 48 y 65 litros (Osprey Exos 48/Atmos AG 65, Naturehike Rock 60L).",
  },
  {
    q: "¿Dónde se recorta más peso gastando menos dinero?",
    a: "Primero elimina los 'por si acaso' (ropa duplicada, botes de aseo grandes y libros físicos: ahorras 1.5–2 kg gratis). Después ataca Los 3 Grandes: cambiar una mochila de 2.2 kg, una tienda de 2.6 kg y un saco sintético de 1.5 kg por opciones ligeras de Naturehike, Osprey o Therm-a-Rest quita más de 3 kilos reales.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: "Charlie Lingan",
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Hero Juno ("Protein Iced Tea") Adapted to Ultralight Hiking & Pack Weight */}
      <HeroBackpackStage
        activeCount={published.length}
        imagesCount={featuredWithPhotos.length}
      />

      {/* 2. Curved Arched Forest-Espresso Marquee Divider */}
      <CurvedMarqueeDivider />

      {/* 3. Interactive Backpack Weight Calculator & Smart Lighter Amazon Alternatives */}
      <BackpackWeightCalculator publishedSlugs={publishedSlugs} />

      {/* 4. Juno Sticky Pack + Flowing White Wave + 4 Alternating Tilted Cards */}
      <StickyBackpackScrollSection />

      {/* 5. Juno 3-Profile Route Weight Showcase */}
      <RouteWeightLineupShowcase />

      {/* 5b. Live Amazon ES Flagship Ultralight Gear Showcase */}
      <AmazonHomeShowcase publishedSlugs={publishedSlugs} />

      {/* 6. Mandatory Visual Gallery: EXCLUSIVELY the 20 Day-1 Transactional Articles with Real WebP Photos */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="analisis-visuales"
          className="scroll-mt-20 border-y border-[#e2d5c3] bg-white py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="font-script-note text-2xl font-bold text-[#c66b38]">
                  selección editorial con análisis de peso real
                </span>
                <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#1e271f] sm:text-5xl">
                  Rankings y Análisis Destacados en Amazon
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#465447]">
                  Comparativas técnicas y reseñas detalladas de los modelos líderes en Amazon España y USA/Latinoamérica: Osprey, Deuter, Naturehike, The North Face, Therm-a-Rest, Black Diamond, Sawyer y BRS.
                </p>
              </div>
              <Link
                href="/guias/"
                className="inline-flex items-center gap-2 rounded-full bg-[#1e271f] px-5 py-2.5 text-xs font-extrabold text-[#faf5ee] hover:bg-[#314033] self-start"
              >
                Ver todas las guías →
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  className="cpmm-card group flex flex-col overflow-hidden rounded-3xl border border-[#e2d5c3] bg-[#faf5ee]/55"
                >
                  <div className="relative overflow-hidden bg-[#e4be99]/30">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {item.transactionalSubtype && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#1e271f]/90 px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase text-[#e4be99]">
                        {SUBTYPE_LABELS[item.transactionalSubtype]}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="font-display text-base font-black leading-snug text-[#1e271f] group-hover:text-[#c66b38] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#465447] line-clamp-2">
                        {item.metaDescription}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#e2d5c3] pt-3 text-[11px] font-bold text-[#1e271f]">
                      <span>{item.readTime}</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">
                        Ver análisis →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. 8 Thematic Cluster Hubs Bento Grid */}
      <section id="categorias" className="scroll-mt-20 py-16 sm:py-24">
        <div className="wrap">
          <div className="reveal max-w-2xl">
            <span className="font-script-note text-2xl font-bold text-[#c66b38]">
              arquitectura por silos de equipamiento
            </span>
            <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#1e271f] sm:text-5xl">
              Explora las 8 Categorías Especializadas
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/categoria/${c.id}/`}
                className="cpmm-card group flex flex-col justify-between rounded-3xl border border-[#e2d5c3] bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e4be99]/50 text-xl">
                      {c.icon}
                    </span>
                    <span className="rounded-full bg-[#faf5ee] px-3 py-1 font-mono text-[11px] font-bold text-[#465447]">
                      {countByCluster.get(c.id) || 0} activas
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-black leading-snug text-[#1e271f] group-hover:text-[#c66b38] transition-colors">
                    {c.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#465447]">
                    {c.description}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#ede2d4] pt-3 font-mono text-[10px] font-bold text-[#6c776b]">
                  {c.badge}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Featured Trending Informational Guides */}
      {featuredInfos.length > 0 && (
        <section id="guias" className="scroll-mt-20 border-t border-[#e2d5c3] bg-[#f4ebdf]/70 py-16 sm:py-24">
          <div className="wrap">
            <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="font-script-note text-2xl font-bold text-[#c66b38]">
                  tendencias de búsqueda en Google
                </span>
                <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#1e271f] sm:text-5xl">
                  Guías de Peso, Planificación y Rutas
                </h2>
              </div>
              <Link
                href="/guias/"
                className="rounded-full border border-[#1e271f]/20 bg-white px-5 py-2.5 text-xs font-extrabold text-[#1e271f] hover:border-[#1e271f] self-start"
              >
                Explorar índice completo →
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((info) => (
                <Link
                  key={info.slug}
                  href={`/${info.slug}/`}
                  className="cpmm-card group flex flex-col justify-between rounded-3xl border border-[#e2d5c3] bg-white p-5"
                >
                  <div>
                    <span className="inline-flex rounded-full bg-[#e4be99]/50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase text-[#1e271f]">
                      Guía Verificada
                    </span>
                    <h3 className="mt-3 font-display text-base font-black leading-snug text-[#1e271f] group-hover:text-[#c66b38] transition-colors">
                      {info.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#465447] line-clamp-3">
                      {info.metaDescription}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#ede2d4] pt-3 text-[11px] font-bold text-[#1e271f]">
                    <span>{info.readTime}</span>
                    <span>Leer →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. E-E-A-T Editorial Trust + Smooth Home FAQ Accordion */}
      <section className="py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="rounded-[2.25rem] bg-[#1e271f] p-7 sm:p-8 text-[#faf5ee]">
              <span className="font-script-note text-2xl font-bold text-[#e4be99]">
                rigor en cada gramo
              </span>
              <h2 className="mt-1 font-display text-3xl font-black leading-tight text-white">
                Cómo Evaluamos Mochilas y Equipo Ultraligero
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#e2d5c3]">
                En <strong>CuantoPesaMiMochila.com</strong> contrastamos pesos reales en báscula frente a fichas oficiales, normas ISO 23537 en sacos de dormir, Valor R ASTM F3340 en esterillas, columna de agua en tiendas y durabilidad en rutas reales antes de recomendar un modelo en Amazon.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <Link
                  href="/sobre-nosotros/"
                  className="rounded-full bg-[#e4be99] px-5 py-2.5 text-xs font-black text-[#1e271f] hover:bg-white transition-colors"
                >
                  Nuestra Metodología
                </Link>
                <Link
                  href="/carlos-eden-lingan-borja/"
                  className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10 transition-colors"
                >
                  Sobre el Propietario
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <span className="font-script-note text-2xl font-bold text-[#c66b38]">
              dudas frecuentes resueltas
            </span>
            <h2 className="font-display text-3xl font-black tracking-tight text-[#1e271f]">
              Preguntas Clave Sobre el Peso de la Mochila
            </h2>
            <div className="mt-4 space-y-3">
              {HOME_FAQS.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-3xl border border-[#e2d5c3] bg-white p-5 open:border-[#1e271f]/40"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-base font-extrabold text-[#1e271f] list-none">
                    <span>{faq.q}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f4ebdf] text-sm font-black transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#465447]">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
