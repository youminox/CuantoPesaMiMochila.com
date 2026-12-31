"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonFetchedAt,
  isLivePriceEligible,
  pickBestSearchProduct,
  type LiveAmazonProduct,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface ShowcaseItem {
  id: string;
  name: string;
  badge: string;
  icon: string;
  weight: string;
  spec: string;
  summary: string;
  queryES: string;
  queryUS: string;
  relatedSlug?: string;
}

const FLAGSHIP_PRODUCTS: ShowcaseItem[] = [
  {
    id: "osprey-exos-48",
    name: "Osprey Exos 48 Ultraligera",
    badge: "Mochila Estrella UL",
    icon: "🎒",
    weight: "1.240 g",
    spec: "48L · Espalda AirSpeed ventilada",
    summary:
      "Referencia mundial en trekking ligero de varios días y Camino de Santiago: bastidor de aluminio ligero con transferencia real a caderas.",
    queryES: "Osprey Exos 48 mochila ultraligera",
    queryUS: "Osprey Exos 48 ultralight backpack",
    relatedSlug: "osprey-exos-48-analisis-mochila-ultraligera",
  },
  {
    id: "bascula-equipaje-50kg",
    name: "Báscula Digital de Equipaje 50 kg",
    badge: "Audita Tu Peso Real",
    icon: "⚖️",
    weight: "95 g",
    spec: "Precisión 10 g · Hasta 50 kg",
    summary:
      "Comprueba el peso exacto de tu mochila antes de salir de casa o embarcar en cabina y evita sorpresas en espalda y aeropuertos.",
    queryES: "bascula digital equipaje maletas 50kg",
    queryUS: "digital luggage hanging scale 110lb",
    relatedSlug: "mejores-bolsas-estancas-basculas-equipaje-mochileros",
  },
  {
    id: "ultra-sil-dry-bag",
    name: "Sea to Summit Ultra-Sil Dry Bag",
    badge: "Organización Estanca",
    icon: "💧",
    weight: "35–65 g",
    spec: "Cordura 30D Siliconado · Impermeable",
    summary:
      "Separa ropa seca, saco de dormir y electrónica en bolsas ultraligeras de compresión sin añadir peso muerto a la mochila.",
    queryES: "Sea to Summit Ultra-Sil Dry Bag bolsa estanca",
    queryUS: "Sea to Summit Ultra-Sil Dry Bag",
    relatedSlug: "mejores-bolsas-estancas-basculas-equipaje-mochileros",
  },
  {
    id: "neoair-xlite-nxt",
    name: "Therm-a-Rest NeoAir XLite NXT",
    badge: "Descanso 3 Estaciones",
    icon: "🛌",
    weight: "370 g",
    spec: "Valor R 4.5 (ASTM) · 7.6 cm grosor",
    summary:
      "La esterilla hinchable con mejor relación aislamiento/peso para bajar de 5 kg de peso base sin pasar frío desde el suelo.",
    queryES: "Therm-a-Rest NeoAir XLite NXT esterilla",
    queryUS: "Therm-a-Rest NeoAir XLite NXT sleeping pad",
    relatedSlug: "therm-a-rest-neoair-xlite-nxt-analisis-valor-r",
  },
];

export default function AmazonHomeShowcase({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [liveMap, setLiveMap] = useState<Record<string, LiveAmazonProduct>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("cpmm-region-change", onChange);
    return () => window.removeEventListener("cpmm-region-change", onChange);
  }, []);

  useEffect(() => {
    if (region !== "ES") {
      setLiveMap({});
      return;
    }

    let cancelled = false;
    fetchAmazonBundle({
      searchQueries: FLAGSHIP_PRODUCTS.map((p) => p.queryES),
      country: "ES",
    }).then((bundle) => {
      if (cancelled || !bundle.live) return;
      const next: Record<string, LiveAmazonProduct> = {};
      for (const item of FLAGSHIP_PRODUCTS) {
        const best = pickBestSearchProduct(bundle.searches[item.queryES]);
        if (best) next[item.id] = best;
      }
      setLiveMap(next);
    });

    return () => {
      cancelled = true;
    };
  }, [region]);

  const anyLiveFetchedAt = useMemo(() => {
    if (region !== "ES") return "";
    const first = Object.values(liveMap).find(
      (it) => isLivePriceEligible("ES", it) && Boolean(it.fetched_at)
    );
    return first ? formatAmazonFetchedAt(first.fetched_at) : "";
  }, [region, liveMap]);

  return (
    <section
      id="vitrina-amazon"
      className="scroll-mt-20 border-t border-[#e2d5c3] bg-[#faf5ee] py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="font-script-note text-2xl font-bold text-[#c66b38]">
              esenciales verificados gramo a gramo
            </span>
            <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#1e271f] sm:text-5xl">
              Equipamiento Estrella en Amazon para Bajar Kilos
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#465447]">
              Cuatro piezas clave con peso verificado que marcan la mayor diferencia en rutas de senderismo, Camino de Santiago y viajes de cabina.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#1e271f]/15 bg-white px-3.5 py-1.5 font-mono text-[11px] font-bold text-[#465447]">
            <span>{region === "ES" ? "🇪🇸 Amazon España" : "🌎 Amazon USA / Latam"}</span>
          </span>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FLAGSHIP_PRODUCTS.map((item) => {
            const live = region === "ES" ? liveMap[item.id] : undefined;
            const showPrice = isLivePriceEligible(region, live);
            const imgUrl =
              region === "ES" && !failedImages[item.id]
                ? live?.image_large_url || live?.image_medium_url || null
                : null;

            return (
              <article
                key={item.id}
                className="cpmm-card flex flex-col justify-between rounded-3xl border border-[#e2d5c3] bg-white p-5 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex rounded-full bg-[#e4be99]/55 px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wide text-[#1e271f]">
                      {item.badge}
                    </span>
                    <span className="rounded-full bg-[#faf5ee] px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-[#c66b38]">
                      {item.weight}
                    </span>
                  </div>

                  {imgUrl ? (
                    <a
                      href={live?.detail_page_url || undefined}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="mt-4 flex h-40 w-full items-center justify-center rounded-2xl border border-[#ede2d4] bg-white p-3"
                    >
                      <img
                        src={imgUrl}
                        alt={item.name}
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="max-h-full max-w-full object-contain"
                      />
                    </a>
                  ) : (
                    <div className="mt-4 flex h-24 w-full items-center justify-between rounded-2xl bg-[#faf5ee] px-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e4be99]/50 text-2xl">
                        {item.icon}
                      </span>
                      <span className="text-right font-mono text-[11px] font-bold text-[#465447]">
                        {item.spec}
                      </span>
                    </div>
                  )}

                  <h3 className="mt-4 font-display text-lg font-black leading-snug text-[#1e271f]">
                    {item.name}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] font-bold text-[#6c776b]">
                    {item.spec}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#465447]">
                    {item.summary}
                  </p>

                  {/* Strict Hybrid Mode: EUR live price & stock ONLY in ES when live */}
                  {region === "ES" && live?.is_out_of_stock && (
                    <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[11px] font-bold text-amber-900">
                      ⚠ Temporalmente sin stock en Amazon.es
                    </p>
                  )}

                  {showPrice && live && !live.is_out_of_stock && (
                    <div className="mt-3 flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-xl font-black text-[#1e271f]">
                        {live.price_display}
                      </span>
                      {live.list_price_display &&
                        live.list_price_display !== live.price_display && (
                          <span className="font-mono text-xs text-[#6c776b] line-through">
                            {live.list_price_display}
                          </span>
                        )}
                      {live.savings_percentage && live.savings_percentage > 0 && (
                        <span className="rounded-full bg-emerald-700 px-2 py-0.5 font-mono text-[10px] font-extrabold text-white">
                          -{live.savings_percentage}%
                        </span>
                      )}
                      {live.in_stock && (
                        <span className="text-[11px] font-extrabold text-emerald-700">
                          ✓ En stock
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-5 space-y-2 border-t border-[#ede2d4] pt-4">
                  <AmazonButton
                    queryES={item.queryES}
                    queryUS={item.queryUS}
                    liveUrl={live?.detail_page_url}
                    livePriceDisplay={showPrice ? live?.price_display : null}
                    isLive={Boolean(live)}
                    regionOverride={region}
                    compact
                    className="w-full"
                  />
                  {item.relatedSlug && publishedSet.has(item.relatedSlug) && (
                    <Link
                      href={`/${item.relatedSlug}/`}
                      className="block text-center text-[11px] font-bold text-[#465447] hover:text-[#1e271f] hover:underline"
                    >
                      Leer análisis técnico →
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {anyLiveFetchedAt && (
          <p className="mt-5 text-[11px] text-[#6c776b]">
            Precios y disponibilidad de Amazon España actualizados el {anyLiveFetchedAt}. Sujetos a cambios en Amazon.es. Enlaces de afiliado sin coste extra.
          </p>
        )}
      </div>
    </section>
  );
}
