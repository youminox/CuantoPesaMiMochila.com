"use client";

import { useEffect, useMemo, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonBundle,
  fetchAmazonSearchAlternatives,
  fetchAmazonVariations,
  formatAmazonFetchedAt,
  isLivePriceEligible,
  pickBestSearchProduct,
  type LiveAmazonProduct,
  type LiveAmazonVariation,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface AmazonProductCardProps {
  product: ArticleProduct;
  index?: number;
  regionOverride?: AmazonStoreRegion;
  externalLiveManaged?: boolean;
  liveItem?: LiveAmazonProduct | null;
  liveAlternatives?: LiveAmazonProduct[];
  liveVariations?: LiveAmazonVariation[];
}

export default function AmazonProductCard({
  product,
  index,
  regionOverride,
  externalLiveManaged = false,
  liveItem: propLiveItem = null,
  liveAlternatives: propAlternatives,
  liveVariations: propVariations,
}: AmazonProductCardProps) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonStoreRegion>("ES");
  const [selfLiveItem, setSelfLiveItem] = useState<LiveAmazonProduct | null>(null);
  const [alternatives, setAlternatives] = useState<LiveAmazonProduct[]>(propAlternatives || []);
  const [variations, setVariations] = useState<LiveAmazonVariation[]>(propVariations || []);
  const [selectedVariationAsin, setSelectedVariationAsin] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const region = regionOverride ?? detectedRegion;
  const activeLiveItem = externalLiveManaged ? propLiveItem : selfLiveItem;

  useEffect(() => {
    if (regionOverride) return;
    setDetectedRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setDetectedRegion(detail);
    };
    window.addEventListener("cpmm-region-change", onChange);
    return () => window.removeEventListener("cpmm-region-change", onChange);
  }, [regionOverride]);

  useEffect(() => {
    if (propAlternatives) setAlternatives(propAlternatives);
  }, [propAlternatives]);

  useEffect(() => {
    if (propVariations) setVariations(propVariations);
  }, [propVariations]);

  // Self-fetch when used standalone (e.g. /calculadora/)
  useEffect(() => {
    if (externalLiveManaged) return;
    if (region !== "ES") {
      setSelfLiveItem(null);
      setVariations([]);
      setAlternatives([]);
      return;
    }

    let cancelled = false;
    fetchAmazonBundle({
      asins: product.asinES ? [product.asinES] : [],
      searchQueries: product.asinES ? [] : [product.queryES],
      variationAsin: product.asinES,
      country: "ES",
    }).then((bundle) => {
      if (cancelled || !bundle.live) return;
      const found =
        (product.asinES && bundle.items[product.asinES.toUpperCase()]) ||
        pickBestSearchProduct(bundle.searches[product.queryES]);
      if (found) setSelfLiveItem(found);
      if (bundle.variations.length > 1) setVariations(bundle.variations);
    });

    return () => {
      cancelled = true;
    };
  }, [externalLiveManaged, region, product.asinES, product.queryES]);

  // Fetch variations if we have a live ES ASIN and none were pre-fetched
  useEffect(() => {
    if (region !== "ES") return;
    const targetAsin = activeLiveItem?.asin || product.asinES;
    if (!targetAsin || variations.length > 1) return;
    if (propVariations && propVariations.length > 0) return;

    let cancelled = false;
    fetchAmazonVariations(targetAsin).then((res) => {
      if (!cancelled && res.variations.length > 1) {
        setVariations(res.variations);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [region, activeLiveItem?.asin, product.asinES, variations.length, propVariations]);

  // Selected variation or primary live item
  const selectedVariation = useMemo(() => {
    if (!selectedVariationAsin || variations.length === 0) return null;
    return variations.find((v) => v.asin === selectedVariationAsin) || null;
  }, [selectedVariationAsin, variations]);

  const effectiveIsOutOfStock =
    region === "ES" &&
    Boolean(selectedVariation ? selectedVariation.is_out_of_stock : activeLiveItem?.is_out_of_stock);

  // Automatic in-stock alternatives via SearchItems when out of stock in ES
  useEffect(() => {
    if (region !== "ES" || !effectiveIsOutOfStock) return;
    if (alternatives.length > 0) return;

    let cancelled = false;
    fetchAmazonSearchAlternatives(product.queryES, activeLiveItem?.asin, 3).then((alts) => {
      if (!cancelled && alts.length > 0) setAlternatives(alts);
    });
    return () => {
      cancelled = true;
    };
  }, [region, effectiveIsOutOfStock, alternatives.length, product.queryES, activeLiveItem?.asin]);

  const effectivePriceDisplay = selectedVariation
    ? selectedVariation.price_display
    : activeLiveItem?.price_display || null;
  const effectiveListPriceDisplay = selectedVariation
    ? selectedVariation.list_price_display
    : activeLiveItem?.list_price_display || null;
  const effectiveSavingsPct = selectedVariation
    ? selectedVariation.savings_percentage
    : activeLiveItem?.savings_percentage || null;
  const effectiveInStock = selectedVariation
    ? selectedVariation.in_stock
    : Boolean(activeLiveItem?.in_stock);
  const effectiveUrl = selectedVariation
    ? selectedVariation.detail_page_url
    : activeLiveItem?.detail_page_url || null;
  const effectiveImageUrl =
    region === "ES"
      ? selectedVariation?.image_url ||
        activeLiveItem?.image_large_url ||
        activeLiveItem?.image_medium_url ||
        null
      : null;

  const showLivePrice = isLivePriceEligible(region, { price_display: effectivePriceDisplay });
  const isLive = region === "ES" && Boolean(activeLiveItem || selectedVariation);
  const fetchedAtLabel = isLive ? formatAmazonFetchedAt(activeLiveItem?.fetched_at) : "";

  useEffect(() => {
    setImgFailed(false);
  }, [effectiveImageUrl]);

  return (
    <article className="cpmm-card rounded-3xl border border-[#e2d5c3] bg-white p-5 sm:p-6 shadow-xs">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        {effectiveImageUrl && !imgFailed && (
          <a
            href={effectiveUrl || undefined}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="mx-auto flex h-36 w-36 shrink-0 items-center justify-center rounded-2xl border border-[#e2d5c3] bg-white p-3 shadow-xs transition-transform hover:scale-[1.02] sm:mx-0"
          >
            <img
              src={effectiveImageUrl}
              alt={product.name}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="max-h-full max-w-full object-contain"
            />
          </a>
        )}

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {typeof index === "number" && (
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#1e271f] font-mono text-xs font-extrabold text-[#e4be99]">
                #{index + 1}
              </span>
            )}
            {product.badge && (
              <span className="inline-flex rounded-full bg-[#e4be99]/60 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-[#1e271f]">
                {product.badge}
              </span>
            )}
            {showLivePrice && effectiveInStock && !effectiveIsOutOfStock && (
              <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800">
                ✓ En stock
              </span>
            )}
            {showLivePrice && effectiveSavingsPct && effectiveSavingsPct > 0 && (
              <span className="inline-flex rounded-full bg-emerald-700 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-white">
                -{effectiveSavingsPct}%
              </span>
            )}
          </div>

          <h3 className="mt-2.5 font-display text-xl font-black tracking-tight text-[#1e271f]">
            {product.name}
          </h3>
          <p className="mt-1 text-xs font-semibold text-[#c66b38]">
            Ideal para: <span className="text-[#1e271f]">{product.bestFor}</span>
          </p>

          {/* Strict Hybrid Mode: EUR Live Price ONLY when region === "ES" and live with price_display */}
          {showLivePrice && !effectiveIsOutOfStock && (
            <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
              <span className="font-display text-2xl font-black text-[#1e271f]">
                {effectivePriceDisplay}
              </span>
              {effectiveListPriceDisplay && effectiveListPriceDisplay !== effectivePriceDisplay && (
                <span className="font-mono text-xs font-semibold text-[#6c776b] line-through">
                  {effectiveListPriceDisplay}
                </span>
              )}
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                Amazon.es en directo
              </span>
            </div>
          )}

          {/* Out-of-stock amber alert in ES */}
          {effectiveIsOutOfStock && (
            <div className="mt-3 rounded-2xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs font-semibold text-amber-950">
              <span className="font-extrabold">⚠ Temporalmente sin stock</span> en Amazon España.
              {alternatives.length > 0 && (
                <span className="ml-1 font-normal">
                  Mira abajo alternativas similares disponibles ahora mismo.
                </span>
              )}
            </div>
          )}
        </div>

        <div className="shrink-0 sm:self-start">
          <AmazonButton
            queryES={product.queryES}
            queryUS={product.queryUS}
            asinES={product.asinES}
            asinUS={product.asinUS}
            liveUrl={effectiveUrl}
            livePriceDisplay={showLivePrice ? effectivePriceDisplay : null}
            isLive={isLive}
            regionOverride={region}
            label={
              effectiveIsOutOfStock
                ? "Comprobar stock en Amazon.es"
                : undefined
            }
          />
        </div>
      </div>

      {/* Interactive GetVariations Selector when variations.length > 1 in ES */}
      {region === "ES" && variations.length > 1 && (
        <div className="mt-4 rounded-2xl border border-[#e2d5c3] bg-[#faf5ee]/70 p-3.5">
          <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#6c776b]">
            Variantes disponibles en Amazon España
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {variations.slice(0, 6).map((v) => {
              const isSelected =
                selectedVariationAsin === v.asin ||
                (!selectedVariationAsin && activeLiveItem?.asin === v.asin);
              return (
                <button
                  key={v.asin}
                  type="button"
                  onClick={() => setSelectedVariationAsin(v.asin)}
                  className={`rounded-full border px-3 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                    isSelected
                      ? "border-[#1e271f] bg-[#1e271f] text-[#faf5ee]"
                      : "border-[#e2d5c3] bg-white text-[#1e271f] hover:border-[#1e271f]"
                  }`}
                >
                  <span>{v.label}</span>
                  {v.price_display && (
                    <span className="ml-1.5 font-mono opacity-85">{v.price_display}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Automatic In-Stock Alternatives when Out of Stock */}
      {effectiveIsOutOfStock && alternatives.length > 0 && (
        <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50/50 p-4">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
            Alternativas en stock ahora en Amazon España
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {alternatives.slice(0, 2).map((alt) => (
              <a
                key={alt.asin}
                href={alt.detail_page_url || undefined}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-[#e2d5c3] bg-white p-3 transition-colors hover:border-[#1e271f]"
              >
                {(alt.image_medium_url || alt.image_large_url) && (
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#ede2d4] bg-white p-1">
                    <img
                      src={alt.image_medium_url || alt.image_large_url || ""}
                      alt={alt.title || "Alternativa en Amazon"}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-xs font-bold text-[#1e271f]">
                    {alt.title || "Ver alternativa en Amazon.es"}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    {alt.price_display && (
                      <span className="font-mono text-xs font-black text-[#1e271f]">
                        {alt.price_display}
                      </span>
                    )}
                    <span className="text-[10px] font-extrabold text-emerald-700">✓ En stock</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {(product.weightGrams || product.capacityOrSpec || product.materialOrTech) && (
        <div className="mt-4 grid gap-2 rounded-2xl bg-[#faf5ee] p-3.5 sm:grid-cols-3">
          {product.weightGrams && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#6c776b]">
                Peso Real
              </span>
              <span className="text-xs font-bold text-[#1e271f]">{product.weightGrams}</span>
            </div>
          )}
          {product.capacityOrSpec && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#6c776b]">
                Capacidad / Rango
              </span>
              <span className="text-xs font-bold text-[#1e271f]">{product.capacityOrSpec}</span>
            </div>
          )}
          {product.materialOrTech && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#6c776b]">
                Material / Tecnología
              </span>
              <span className="text-xs font-bold text-[#1e271f]">{product.materialOrTech}</span>
            </div>
          )}
        </div>
      )}

      <p className="mt-4 text-sm leading-relaxed text-[#2d382e]">{product.analysis}</p>

      {product.keySpecs && product.keySpecs.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.keySpecs.map((spec) => (
            <span
              key={spec}
              className="rounded-full border border-[#e2d5c3] bg-[#faf5ee] px-3 py-1 font-mono text-[11px] font-semibold text-[#465447]"
            >
              {spec}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-900/10 bg-emerald-50/70 p-3.5">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-emerald-900">
            ✓ Puntos Fuertes
          </p>
          <ul className="mt-2 space-y-1.5 text-xs text-emerald-950">
            {product.pros.map((pro) => (
              <li key={pro} className="flex gap-2">
                <span className="font-bold text-emerald-700">+</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-amber-900/10 bg-amber-50/70 p-3.5">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
            ✕ A Tener en Cuenta
          </p>
          <ul className="mt-2 space-y-1.5 text-xs text-amber-950">
            {product.cons.map((con) => (
              <li key={con} className="flex gap-2">
                <span className="font-bold text-amber-700">−</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#ede2d4] pt-4">
        <span className="text-[11px] text-[#6c776b]">
          {showLivePrice && fetchedAtLabel
            ? `Precio y disponibilidad en Amazon.es consultados el ${fetchedAtLabel} (sujeto a cambios).`
            : "Enlace de afiliado Amazon con detección automática España / USA-Latam."}
        </span>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={product.asinES}
          asinUS={product.asinUS}
          liveUrl={effectiveUrl}
          livePriceDisplay={showLivePrice ? effectivePriceDisplay : null}
          isLive={isLive}
          regionOverride={region}
          compact
        />
      </div>
    </article>
  );
}
