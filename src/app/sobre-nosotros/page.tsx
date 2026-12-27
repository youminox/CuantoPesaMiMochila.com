import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología de Evaluación — ${SITE_DOMAIN}`,
  description:
    "Conoce cómo evaluamos mochilas, sacos de dormir, tiendas ultraligeras, bastones y equipamiento de trekking en CuantoPesaMiMochila.com.",
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-8">
        <div className="rounded-[2.25rem] bg-[#e4be99] p-7 sm:p-10">
          <span className="inline-flex rounded-full bg-[#1e271f] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#e4be99]">
            E-E-A-T · Metodología Independiente
          </span>
          <h1 className="mt-3 font-display text-3xl font-black text-[#1e271f] sm:text-5xl">
            Sobre {SITE_NAME} y Cómo Investigamos el Equipo
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#2d382e]">
            <strong>{SITE_DOMAIN}</strong> es una plataforma editorial independiente en español fundada y dirigida por <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.address}), dedicada a ayudar a senderistas, peregrinos y viajeros de aventura a reducir el peso de su mochila con criterio técnico y sin gastar dinero en promesas vacías.
          </p>
        </div>

        <div className="rounded-3xl border border-[#e2d5c3] bg-white p-7 sm:p-9 space-y-5 text-sm sm:text-[15px] leading-relaxed text-[#2d382e]">
          <h2 className="font-display text-2xl font-black text-[#1e271f]">
            Nuestro Proceso de Investigación y Verificación de Productos
          </h2>
          <p>
            En el mercado de montaña abundan pesos declarados incompletos (tiendas pesadas sin piquetas ni vientos, sacos sin bolsa de compresión o temperaturas de confort sin norma). Para evitar sorpresas en la báscula, cada ficha y comparativa sigue cuatro filtros obligatorios:
          </p>
          <ul className="space-y-3 pl-4 list-disc">
            <li>
              <strong>Peso real vs peso mínimo:</strong> Diferenciamos el peso mínimo de ruta (trail weight) frente al peso empaquetado completo con fundas, piquetas y accesorios.
            </li>
            <li>
              <strong>Normas técnicas verificables:</strong> Priorizamos sacos certificados bajo norma <em>ISO 23537 / EN 13537</em>, esterillas con Valor R probado bajo <em>ASTM F3340</em>, frontales con estándar <em>ANSI FL1</em> y filtros con tamaño de poro verificado en micras (0.1 µm).
            </li>
            <li>
              <strong>Relación gramos ahorrados por euro/dólar:</strong> No recomendamos pagar el triple por ahorrar 20 gramos si un cambio de 50 € en Los 3 Grandes ahorra 900 gramos.
            </li>
            <li>
              <strong>Transparencia comercial total:</strong> Ninguna marca paga por aparecer en nuestros rankings. Financiamos el mantenimiento gratuito de la calculadora mediante enlaces de afiliado de Amazon y publicidad de Google AdSense.
            </li>
          </ul>

          <div className="pt-4 flex flex-wrap gap-3">
            <Link
              href="/carlos-eden-lingan-borja/"
              className="rounded-full bg-[#1e271f] px-5 py-2.5 text-xs font-extrabold text-[#faf5ee]"
            >
              Conocer al Propietario Editorial
            </Link>
            <Link
              href="/calculadora/"
              className="rounded-full border border-[#1e271f]/20 bg-[#faf5ee] px-5 py-2.5 text-xs font-extrabold text-[#1e271f]"
            >
              Probar la Calculadora de Peso
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
