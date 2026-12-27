import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Términos y Condiciones de Uso — ${SITE_DOMAIN}`,
  description:
    "Condiciones legales de acceso, uso de la calculadora de peso y contenidos editoriales de CuantoPesaMiMochila.com.",
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosCondicionesPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2rem] bg-[#e4be99] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black text-[#1e271f] sm:text-4xl">
            Términos y Condiciones
          </h1>
          <p className="mt-2 text-sm text-[#2d382e]">
            Propiedad de <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.address})
          </p>
        </div>

        <div className="rounded-3xl border border-[#e2d5c3] bg-white p-7 sm:p-9 space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#2d382e]">
          <h2 className="font-display text-xl font-black text-[#1e271f]">1. Objeto y Aceptación</h2>
          <p>
            El acceso y uso de <strong>{SITE_DOMAIN}</strong>, titularidad de <strong>{LEGAL_OWNER.name}</strong> (domiciliado en {LEGAL_OWNER.address}, correo {LEGAL_OWNER.email}), atribuye la condición de usuario e implica la aceptación plena de los presentes Términos y Condiciones.
          </p>

          <h2 className="font-display text-xl font-black text-[#1e271f]">2. Carácter Informativo y Seguridad en Montaña</h2>
          <p>
            Las cifras de peso, recomendaciones de capacidad, rangos térmicos y cálculos de la herramienta interactiva tienen carácter orientativo y educativo. Cada senderista o montañero es responsable de evaluar su condición física, las condiciones meteorológicas reales, la normativa local de acampada y las instrucciones oficiales de seguridad del fabricante del equipamiento.
          </p>

          <h2 className="font-display text-xl font-black text-[#1e271f]">3. Propiedad Intelectual</h2>
          <p>
            Todos los textos, tablas comparativas, diseño gráfico, código fuente de la calculadora y fotografías generadas para {SITE_DOMAIN} pertenecen a <strong>{LEGAL_OWNER.name}</strong>. Las marcas comerciales mencionadas (Osprey, Deuter, Naturehike, The North Face, Black Diamond, Petzl, Therm-a-Rest, Sea to Summit, MSR, Sawyer, entre otras) pertenecen a sus respectivos propietarios y se citan exclusivamente con fines informativos y comparativos.
          </p>

          <h2 className="font-display text-xl font-black text-[#1e271f]">4. Contacto</h2>
          <p>
            Para consultas relacionadas con estos términos, escribe a{" "}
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
