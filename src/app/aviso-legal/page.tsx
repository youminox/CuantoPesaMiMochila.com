import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto — ${SITE_DOMAIN}`,
  description:
    "Datos identificativos legales del propietario y canal directo de contacto de CuantoPesaMiMochila.com.",
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2rem] bg-[#e4be99] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black text-[#1e271f] sm:text-4xl">
            Aviso Legal y Contacto
          </h1>
          <p className="mt-2 text-sm text-[#2d382e]">
            Información legal y titularidad de <strong>{SITE_DOMAIN}</strong>
          </p>
        </div>

        <div className="rounded-3xl border border-[#e2d5c3] bg-white p-7 sm:p-9 space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#2d382e]">
          <ul className="space-y-2">
            <li><strong>Titular y Propietario Legal:</strong> {LEGAL_OWNER.name}</li>
            <li><strong>Domicilio:</strong> {LEGAL_OWNER.address}</li>
            <li>
              <strong>Correo electrónico oficial:</strong>{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline text-[#1e271f]">
                {LEGAL_OWNER.email}
              </a>
            </li>
            <li><strong>Dominio:</strong> {SITE_DOMAIN} ({SITE_URL})</li>
          </ul>
          <p>
            Esta plataforma ofrece contenidos editoriales gratuitos y herramientas de cálculo de peso para senderismo y trekking, financiados mediante el Programa de Afiliados de Amazon y publicidad de Google AdSense.
          </p>
          <p>
            Puedes consultar la página oficial del propietario editorial en{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold underline text-[#c66b38]">
              /carlos-eden-lingan-borja/
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
