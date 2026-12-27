import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Política de Privacidad — ${SITE_DOMAIN}`,
  description:
    "Política de privacidad, cookies, Google AdSense, Amazon Afiliados y protección de datos personales de CuantoPesaMiMochila.com.",
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PoliticaPrivacidadPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2rem] bg-[#e4be99] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black text-[#1e271f] sm:text-4xl">
            Política de Privacidad
          </h1>
          <p className="mt-2 text-sm text-[#2d382e]">
            Responsable del tratamiento: <strong>{LEGAL_OWNER.name}</strong> · Domicilio: {LEGAL_OWNER.address} · Correo: {LEGAL_OWNER.email}
          </p>
        </div>

        <div className="rounded-3xl border border-[#e2d5c3] bg-white p-7 sm:p-9 space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#2d382e]">
          <h2 className="font-display text-xl font-black text-[#1e271f]">1. Identidad del Responsable</h2>
          <p>
            El sitio web <strong>{SITE_DOMAIN}</strong> es propiedad de <strong>{LEGAL_OWNER.name}</strong>, domiciliado en {LEGAL_OWNER.address}, con correo electrónico de contacto{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline font-bold">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>

          <h2 className="font-display text-xl font-black text-[#1e271f]">2. Datos Recopilados y Calculadora Local</h2>
          <p>
            Nuestra Calculadora de Peso de Mochila funciona en tu propio navegador sin exigir registro ni cuentas de usuario. Únicamente guardamos en el almacenamiento local de tu navegador (<code>localStorage</code>) tu preferencia de tienda Amazon (España o USA/Latam) y un identificador anónimo temporal si decides utilizar el chat online de asistencia.
          </p>

          <h2 className="font-display text-xl font-black text-[#1e271f]">3. Publicidad de Google AdSense y Cookies de Terceros</h2>
          <p>
            Este sitio utiliza Google AdSense para mostrar anuncios relevantes. Google y sus socios publicitarios pueden emplear cookies para mostrar anuncios basados en visitas anteriores del usuario a este u otros sitios web. Los usuarios pueden inhabilitar la publicidad personalizada en la Configuración de Anuncios de Google.
          </p>

          <h2 className="font-display text-xl font-black text-[#1e271f]">4. Enlaces a Amazon y Terceros</h2>
          <p>
            Al hacer clic en enlaces de afiliado hacia Amazon España o Amazon Estados Unidos, el usuario abandona {SITE_DOMAIN} y queda sujeto a las políticas de privacidad y cookies de Amazon.
          </p>

          <h2 className="font-display text-xl font-black text-[#1e271f]">5. Derechos del Usuario</h2>
          <p>
            Puedes ejercer tus derechos de acceso, rectificación, supresión o consulta sobre tus datos enviando un correo a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline font-bold">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
