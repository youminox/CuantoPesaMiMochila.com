import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `CARLOS EDEN LINGAN BORJA (Charlie Lingan) — Propietario de ${SITE_DOMAIN}`,
  description:
    "Conoce a CARLOS EDEN LINGAN BORJA (Charlie Lingan), propietario legal, fundador y responsable editorial de CuantoPesaMiMochila.com, nuestra misión y contacto directo.",
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
};

export default function CarlosEdenLinganBorjaPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    inLanguage: "es",
    mainEntity: {
      "@type": "Person",
      name: LEGAL_OWNER.name,
      alternateName: "Charlie Lingan",
      jobTitle: "Fundador, Propietario Legal y Responsable Editorial",
      email: LEGAL_OWNER.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lima",
        addressCountry: "PE",
      },
      sameAs: ["https://charlielingan.com"],
      worksFor: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="py-12 sm:py-16">
        <div className="wrap max-w-4xl space-y-8">
          <div className="rounded-[2.25rem] bg-[#e4be99] p-7 sm:p-11">
            <span className="inline-flex rounded-full bg-[#1e271f] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#e4be99]">
              Transparencia Editorial · Propietario Legal
            </span>
            <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-[#1e271f] sm:text-5xl">
              {LEGAL_OWNER.name}
            </h1>
            <p className="mt-3 text-base font-medium leading-relaxed text-[#2d382e]">
              Fundador, propietario legal y responsable editorial de <strong>{SITE_DOMAIN}</strong>, domiciliado en {LEGAL_OWNER.address}. Esta página acredita con total claridad la titularidad del proyecto cumpliendo las directrices de calidad E-E-A-T de Google, los requisitos de revisión de Google AdSense y el Acuerdo Operativo de Amazon Afiliados.
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#e2d5c3] bg-white p-7 sm:p-9 space-y-5">
            <h2 className="font-display text-2xl font-black tracking-tight text-[#1e271f] sm:text-3xl">
              Por qué Charlie Lingan creó {SITE_DOMAIN}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#2d382e]">
              Soy <strong>{LEGAL_OWNER.name}</strong> (conocido profesionalmente como <strong>Charlie Lingan</strong>) y creé <strong>{SITE_DOMAIN}</strong> con un propósito muy claro y práctico: ayudar a senderistas, peregrinos del Camino de Santiago, montañeros y viajeros de aventura a resolver una de las dudas que más arruina una travesía —cargar kilos innecesarios por no saber cuánto pesa realmente cada pieza del equipo ni qué alternativas más ligeras existen.
            </p>
            <p className="text-[15px] leading-relaxed text-[#2d382e]">
              Al preparar una ruta de uno o varios días suele ser difícil traducir las fichas técnicas de fabricantes a la realidad de tu espalda: cuánto ahorras al pasar de una mochila clásica a una ultraligera, qué temperatura ISO 23537 o Valor R ASTM necesitas según el clima, o qué modelos reales de marcas como Osprey, Deuter, Naturehike, The North Face, Therm-a-Rest o Black Diamond ofrecen la mejor relación entre peso, durabilidad y precio en Amazon España y USA/Latinoamérica. Por eso reunimos en una sola plataforma una calculadora interactiva gramo a gramo junto con guías honestas y comparativas transparentes.
            </p>
            <p className="text-[15px] leading-relaxed text-[#2d382e]">
              Si quieres conocer más sobre mi trabajo digital, proyectos editoriales y trayectoria profesional, puedes visitar mi sitio web oficial{" "}
              <a
                href="https://charlielingan.com"
                className="font-extrabold text-[#c66b38] underline decoration-[#c66b38]/60 underline-offset-4 hover:text-[#1e271f]"
              >
                charlielingan.com
              </a>
              .
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#e2d5c3] bg-white p-7 sm:p-9 space-y-5">
            <h2 className="font-display text-2xl font-black tracking-tight text-[#1e271f]">
              Trayectoria y Respaldo Empresarial
            </h2>
            <p className="text-[15px] leading-relaxed text-[#2d382e]">
              Además de dirigir medios especializados y calculadoras de utilidad real para lectores hispanohablantes, respaldo mi labor editorial con experiencia directa en emprendimiento, comercio electrónico y operaciones en proyectos propios:
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-[#e2d5c3] bg-[#faf5ee] p-5">
                <p className="font-display text-lg font-black text-[#1e271f]">You Minox</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#465447]">
                  Proyecto especializado en comercio electrónico, desarrollo de marca y atención directa al cliente.
                </p>
              </div>
              <div className="rounded-3xl border border-[#e2d5c3] bg-[#faf5ee] p-5">
                <p className="font-display text-lg font-black text-[#1e271f]">Venzzio</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#465447]">
                  Iniciativa comercial enfocada en experiencia de compra digital, curación de catálogo y crecimiento orgánico.
                </p>
              </div>
              <div className="rounded-3xl border border-[#e2d5c3] bg-[#faf5ee] p-5">
                <p className="font-display text-lg font-black text-[#1e271f]">Proflimsa</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#465447]">
                  Respaldo empresarial orientado a estándares operativos, suministro confiable y calidad de servicio en Perú.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-[#1e271f] p-7 sm:p-9 text-[#faf5ee] space-y-4">
            <h2 className="font-display text-2xl font-black text-white">
              Contacto Directo y Responsabilidad Editorial
            </h2>
            <p className="text-sm leading-relaxed text-[#e2d5c3]">
              Si tienes dudas sobre el peso de tu mochila, sugerencias para la calculadora, correcciones técnicas sobre algún modelo o cualquier consulta editorial o legal sobre <strong>{SITE_DOMAIN}</strong>, puedes escribirme directamente a:
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${LEGAL_OWNER.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#e4be99] px-6 py-3 text-sm font-black text-[#1e271f] hover:bg-white transition-colors"
              >
                ✉ {LEGAL_OWNER.email}
              </a>
              <Link
                href="/sobre-nosotros/"
                className="rounded-full border border-white/25 px-5 py-3 text-xs font-bold text-white hover:bg-white/10 transition-colors"
              >
                Ver Metodología Editorial
              </Link>
              <Link
                href="/aviso-afiliados-amazon/"
                className="rounded-full border border-white/25 px-5 py-3 text-xs font-bold text-white hover:bg-white/10 transition-colors"
              >
                Aviso de Afiliados Amazon
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
