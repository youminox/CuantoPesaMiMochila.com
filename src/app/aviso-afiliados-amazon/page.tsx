import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon — ${SITE_DOMAIN}`,
  description:
    "Divulgación oficial del Programa de Afiliados de Amazon España y Amazon USA/Latinoamérica en CuantoPesaMiMochila.com.",
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2rem] bg-[#e4be99] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black text-[#1e271f] sm:text-4xl">
            Aviso de Afiliados de Amazon
          </h1>
          <p className="mt-2 text-sm text-[#2d382e]">
            Titular del sitio: <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.address}) · {LEGAL_OWNER.email}
          </p>
        </div>

        <div className="rounded-3xl border border-[#e2d5c3] bg-white p-7 sm:p-9 space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#2d382e]">
          <p>
            En cumplimiento del Acuerdo Operativo del Programa de Afiliados de Amazon, informamos expresamente que <strong>{SITE_DOMAIN}</strong> (propiedad de <strong>{LEGAL_OWNER.name}</strong>) participa en el Programa de Afiliados de Amazon EU (España, identificador <code>charlielingan-21</code>) y en el Programa de Asociados de Amazon Services LLC (Estados Unidos y Latinoamérica, identificador <code>charlielingan-20</code>).
          </p>
          <p>
            <strong>En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que cumplen los requisitos aplicables.</strong>
          </p>
          <p>
            Hacer clic en nuestros botones o enlaces hacia Amazon y completar una compra <strong>no supone ningún coste adicional ni sobreprecio</strong> para el usuario; el precio final es exactamente el mismo que ofrece Amazon directamente.
          </p>
          <p>
            Los precios, disponibilidad, tallas y promociones de mochilas, sacos de dormir, tiendas, bastones, filtros y demás productos de montaña pueden cambiar en Amazon sin previo aviso. Todos los enlaces salientes hacia Amazon están etiquetados conforme a las directrices de Google con <code>rel=&quot;nofollow sponsored&quot;</code>.
          </p>
          <p>
            Para cualquier consulta sobre nuestra política de divulgación comercial, escribe a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline text-[#1e271f]">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
