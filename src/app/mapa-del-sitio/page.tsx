import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Mapa del Sitio — ${SITE_DOMAIN}`,
  description:
    "Índice HTML completo de todas las páginas, herramientas, categorías y artículos actualmente publicados en CuantoPesaMiMochila.com.",
  alternates: { canonical: `${SITE_URL}/mapa-del-sitio/` },
};

export default function MapaDelSitioPage() {
  const published = getPublishedArticleIndex();

  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-5xl space-y-10">
        <div className="rounded-[2.25rem] bg-[#e4be99] p-7 sm:p-10">
          <span className="inline-flex rounded-full bg-[#1e271f] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#e4be99]">
            Rastreo e Índice HTML · {published.length} artículos activos
          </span>
          <h1 className="mt-3 font-display text-3xl font-black text-[#1e271f] sm:text-5xl">
            Mapa del Sitio de {SITE_DOMAIN}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#2d382e]">
            Acceso directo a nuestra calculadora interactiva, páginas informativas y todas las guías y comparativas actualmente publicadas por categoría.
          </p>
        </div>

        <div className="rounded-3xl border border-[#e2d5c3] bg-white p-6">
          <h2 className="font-display text-xl font-black text-[#1e271f]">Páginas Principales y Legales</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 md:grid-cols-3 text-sm font-semibold text-[#2d382e]">
            <li><Link href="/" className="hover:text-[#c66b38] hover:underline">Inicio</Link></li>
            <li><Link href="/calculadora/" className="hover:text-[#c66b38] hover:underline">Calculadora de Peso de Mochila</Link></li>
            <li><Link href="/guias/" className="hover:text-[#c66b38] hover:underline">Todas las Guías</Link></li>
            <li><Link href="/sobre-nosotros/" className="hover:text-[#c66b38] hover:underline">Sobre Nosotros y Metodología</Link></li>
            <li><Link href="/carlos-eden-lingan-borja/" className="hover:text-[#c66b38] hover:underline">CARLOS EDEN LINGAN BORJA</Link></li>
            <li><Link href="/aviso-afiliados-amazon/" className="hover:text-[#c66b38] hover:underline">Aviso de Afiliados de Amazon</Link></li>
            <li><Link href="/politica-de-privacidad/" className="hover:text-[#c66b38] hover:underline">Política de Privacidad</Link></li>
            <li><Link href="/terminos-y-condiciones/" className="hover:text-[#c66b38] hover:underline">Términos y Condiciones</Link></li>
            <li><Link href="/aviso-legal/" className="hover:text-[#c66b38] hover:underline">Aviso Legal y Contacto</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          {CLUSTERS.map((cluster) => {
            const list = published.filter((a) => a.cluster === cluster.id);
            return (
              <div key={cluster.id} className="rounded-3xl border border-[#e2d5c3] bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ede2d4] pb-3">
                  <h2 className="font-display text-lg font-black text-[#1e271f]">
                    <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#c66b38]">
                      {cluster.icon} {cluster.name}
                    </Link>
                  </h2>
                  <span className="font-mono text-xs font-bold text-[#6c776b]">
                    {list.length} activas
                  </span>
                </div>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2 text-xs font-medium text-[#2d382e]">
                  {list.map((art) => (
                    <li key={art.slug}>
                      <Link href={`/${art.slug}/`} className="hover:text-[#c66b38] hover:underline">
                        {art.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
