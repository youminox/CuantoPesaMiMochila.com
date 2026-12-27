import type { Metadata } from "next";
import BackpackWeightCalculator from "@/components/BackpackWeightCalculator";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Calculadora de Peso de Mochila de Senderismo y Trekking`,
  description:
    "Calcula gratis el peso base y peso total de tu mochila según tu peso corporal, clima, duración y ruta. Compara alternativas más ligeras en Amazon España y USA/Latam.",
  alternates: { canonical: `${SITE_URL}/calculadora/` },
};

const SCALE_PRODUCT = {
  name: "Báscula Digital Portátil de Equipaje 50 kg + Precisión 10 g",
  badge: "Imprescindible antes de salir",
  bestFor: "Pesar tu mochila completa antes de cada viaje y evitar sobrecarga en ruta o avión",
  weightGrams: "95 g",
  capacityOrSpec: "Hasta 50 kg (precisión 10 g)",
  materialOrTech: "Correa nylon + pantalla LCD retroiluminada",
  priceRange: "10–16 €/$",
  keySpecs: ["Tara automática", "Unidades kg / lb / g", "Bloqueo de lectura", "Cabe en un bolsillo"],
  pros: [
    "Te permite comprobar el peso real con agua y comida antes de empezar la etapa",
    "Evita sobrecostes en aerolíneas cuando viajas con mochila de 40L en cabina",
  ],
  cons: [
    "Para objetos diminutos de menos de 20 g conviene complementar con báscula de cocina",
  ],
  analysis:
    "Ninguna estimación mental acierta: la mayoría de senderistas subestima el peso de su mochila entre 1.5 y 3 kilos. Colgar la mochila cargada de una báscula digital portátil de 95 gramos antes de salir de casa es el hábito más barato y efectivo para detectar 'por si acasos' innecesarios.",
  queryES: "bascula digital equipaje maletas mochila 50kg",
  queryUS: "digital luggage hanging scale backpack 110lb",
};

export default function CalculadoraPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);

  return (
    <>
      <section className="bg-[#e4be99]/55 py-10 border-b border-[#1e271f]/10">
        <div className="wrap max-w-4xl">
          <span className="inline-flex rounded-full bg-[#1e271f] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#e4be99]">
            Herramienta Oficial · {SITE_DOMAIN}
          </span>
          <h1 className="mt-3 font-display text-3xl font-black tracking-tight text-[#1e271f] sm:text-5xl">
            Calculadora Interactiva de Peso de Mochila
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#2d382e]">
            Registra el peso individual de cada artículo de tu equipo, comprueba el porcentaje sobre tu peso corporal y simula cuánto peso ahorras al cambiar tus piezas más pesadas por alternativas ultraligeras verificadas.
          </p>
        </div>
      </section>

      <BackpackWeightCalculator publishedSlugs={publishedSlugs} />

      <section className="py-12">
        <div className="wrap max-w-4xl space-y-6">
          <h2 className="font-display text-2xl font-black text-[#1e271f] sm:text-3xl">
            Cómo auditar tu mochila en casa con exactitud
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#2d382e]">
            Para sacar el máximo partido a la calculadora, pesa cada pieza pequeña (frontal, filtro, botiquín, capas de ropa) en una báscula de cocina con precisión de 1 gramo y comprueba el conjunto final con una báscula digital de mano. Recuerda no incluir la ropa que llevas puesta ni los bastones si siempre caminas con ellos en la mano (eso forma parte del <em>Skin-Out Weight</em>, no del Peso Base en espalda).
          </p>
          <AmazonProductCard product={SCALE_PRODUCT} />
        </div>
      </section>
    </>
  );
}
