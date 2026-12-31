"use client";

import { useEffect, useMemo, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonFetchedAt,
  isLivePriceEligible,
  pickBestSearchProduct,
  type LiveAmazonProduct,
  type LiveAmazonVariation,
} from "@/lib/amazon-creators-client";
import AmazonProductCard from "@/components/AmazonProductCard";
import AmazonButton from "@/components/AmazonButton";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
  heading: string;
}

export default function AmazonLiveComparisonBlock({
  products,
  heading,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [liveByIndex, setLiveByIndex] = useState<Record<number, LiveAmazonProduct>>({});
  const [altsByIndex, setAltsByIndex] = useState<Record<number, LiveAmazonProduct[]>>({});
  const [primaryVariations, setPrimaryVariations] = useState<LiveAmazonVariation[]>([]);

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
    if (region !== "ES" || products.length === 0) {
      setLiveByIndex({});
      setAltsByIndex({});
      setPrimaryVariations([]);
      return;
    }

    let cancelled = false;
    const asins = products
      .map((p) => p.asinES)
      .filter((a): a is string => Boolean(a));
    const queries = products
      .filter((p) => !p.asinES && p.queryES)
      .map((p) => p.queryES);
    const firstAsin = products[0]?.asinES;

    fetchAmazonBundle({
      asins,
      searchQueries: queries,
      variationAsin: firstAsin,
      country: "ES",
    }).then((bundle) => {
      if (cancelled || !bundle.live) return;

      const nextLive: Record<number, LiveAmazonProduct> = {};
      const nextAlts: Record<number, LiveAmazonProduct[]> = {};

      products.forEach((prod, idx) => {
        const direct = prod.asinES ? bundle.items[prod.asinES.toUpperCase()] : undefined;
        const searchList = bundle.searches[prod.queryES] || [];
        const matched = direct || pickBestSearchProduct(searchList);

        if (matched) {
          nextLive[idx] = matched;
          const inStockAlts = searchList.filter(
            (item) => item.in_stock && !item.is_out_of_stock && item.asin !== matched.asin
          );
          if (inStockAlts.length > 0) {
            nextAlts[idx] = inStockAlts;
          }
        }
      });

      setLiveByIndex(nextLive);
      setAltsByIndex(nextAlts);
      if (bundle.variations.length > 1) {
        setPrimaryVariations(bundle.variations);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [region, products]);

  const hasAnyLivePrice = useMemo(() => {
    if (region !== "ES") return false;
    return Object.values(liveByIndex).some(
      (item) => isLivePriceEligible("ES", item) || item.is_out_of_stock
    );
  }, [region, liveByIndex]);

  const latestFetchedAt = useMemo(() => {
    const first = Object.values(liveByIndex).find((it) => Boolean(it.fetched_at));
    return first ? formatAmazonFetchedAt(first.fetched_at) : "";
  }, [liveByIndex]);

  if (!products || products.length === 0) return null;

  return (
    <section id="modelos-analizados" className="scroll-mt-24 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-black tracking-tight text-[#1e271f] sm:text-3xl">
            {heading}
          </h2>
          {region === "ES" && hasAnyLivePrice && (
            <p className="mt-1 font-mono text-[11px] font-bold text-emerald-800">
              ✓ Datos y disponibilidad en directo de Amazon España
            </p>
          )}
        </div>

        {products.length > 1 && (
          <div
            className="inline-flex items-center rounded-full border border-[#e2d5c3] bg-white p-1 text-xs font-extrabold shadow-xs"
            role="tablist"
            aria-label="Modo de visualización de productos"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "cards"}
              onClick={() => setViewMode("cards")}
              className={`rounded-full px-3.5 py-1.5 transition-colors cursor-pointer ${
                viewMode === "cards"
                  ? "bg-[#1e271f] text-[#faf5ee]"
                  : "text-[#465447] hover:text-[#1e271f]"
              }`}
            >
              Tarjetas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "table"}
              onClick={() => setViewMode("table")}
              className={`rounded-full px-3.5 py-1.5 transition-colors cursor-pointer ${
                viewMode === "table"
                  ? "bg-[#1e271f] text-[#faf5ee]"
                  : "text-[#465447] hover:text-[#1e271f]"
              }`}
            >
              Tabla Comparativa
            </button>
          </div>
        )}
      </div>

      {viewMode === "cards" ? (
        <div className="space-y-5">
          {products.map((prod, idx) => (
            <AmazonProductCard
              key={prod.name}
              product={prod}
              index={idx}
              regionOverride={region}
              externalLiveManaged
              liveItem={liveByIndex[idx] || null}
              liveAlternatives={altsByIndex[idx]}
              liveVariations={idx === 0 ? primaryVariations : undefined}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="cpmm-table-wrap">
            <table className="cpmm-table">
              <thead>
                <tr>
                  <th>Modelo</th>
                  <th>Peso Real</th>
                  <th>Capacidad / Rango</th>
                  <th>Ideal para</th>
                  {hasAnyLivePrice && <th>Amazon.es</th>}
                  <th>Enlace</th>
                </tr>
              </thead>
              <tbody>
                {products.map((prod, idx) => {
                  const live = region === "ES" ? liveByIndex[idx] : undefined;
                  const showPrice = isLivePriceEligible(region, live);
                  const imgUrl =
                    region === "ES" ? live?.image_medium_url || live?.image_large_url : null;

                  return (
                    <tr key={prod.name}>
                      <td>
                        <div className="flex items-center gap-3">
                          {imgUrl && (
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#e2d5c3] bg-white p-1">
                              <img
                                src={imgUrl}
                                alt={prod.name}
                                loading="lazy"
                                className="max-h-full max-w-full object-contain"
                              />
                            </div>
                          )}
                          <div>
                            <span className="font-bold text-[#1e271f]">{prod.name}</span>
                            {prod.badge && (
                              <span className="mt-0.5 block font-mono text-[10px] font-bold uppercase text-[#c66b38]">
                                {prod.badge}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="font-mono text-xs font-bold text-[#1e271f]">
                        {prod.weightGrams || "—"}
                      </td>
                      <td className="text-xs text-[#465447]">{prod.capacityOrSpec || "—"}</td>
                      <td className="text-xs text-[#465447]">{prod.bestFor}</td>
                      {hasAnyLivePrice && (
                        <td>
                          {live?.is_out_of_stock ? (
                            <span className="inline-flex rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-900">
                              Sin stock
                            </span>
                          ) : showPrice && live ? (
                            <div className="space-y-0.5">
                              <div className="flex items-center gap-1.5">
                                <span className="font-mono text-sm font-black text-[#1e271f]">
                                  {live.price_display}
                                </span>
                                {live.savings_percentage && live.savings_percentage > 0 && (
                                  <span className="rounded-full bg-emerald-700 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
                                    -{live.savings_percentage}%
                                  </span>
                                )}
                              </div>
                              {live.list_price_display &&
                                live.list_price_display !== live.price_display && (
                                  <span className="block font-mono text-[10px] text-[#6c776b] line-through">
                                    {live.list_price_display}
                                  </span>
                                )}
                              {live.in_stock && (
                                <span className="block text-[10px] font-extrabold text-emerald-700">
                                  ✓ En stock
                                </span>
                              )}
                            </div>
                          ) : (
                            <span className="text-[11px] text-[#6c776b]">Consultar</span>
                          )}
                        </td>
                      )}
                      <td>
                        <AmazonButton
                          queryES={prod.queryES}
                          queryUS={prod.queryUS}
                          asinES={prod.asinES}
                          asinUS={prod.asinUS}
                          liveUrl={live?.detail_page_url}
                          livePriceDisplay={showPrice ? live?.price_display : null}
                          isLive={Boolean(live)}
                          regionOverride={region}
                          label="Ver"
                          compact
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {hasAnyLivePrice && latestFetchedAt && (
            <p className="text-[11px] text-[#6c776b]">
              Precios y disponibilidad de Amazon España consultados el {latestFetchedAt}. Sujetos a cambios en Amazon.es.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
