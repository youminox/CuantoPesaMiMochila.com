"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  buildPresetItems,
  GEAR_CATEGORIES,
  LIGHTER_ALTERNATIVES,
  type GearCategoryKey,
  type PackItem,
  type RouteType,
  type TripClimate,
  type TripDuration,
} from "@/lib/backpack-calculator-data";
import { PREFILL_CALCULATOR_EVENT } from "@/lib/chat-constants";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonFetchedAt,
  isLivePriceEligible,
  pickBestSearchProduct,
  type LiveAmazonProduct,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

function formatKg(grams: number): string {
  return (grams / 1000).toFixed(2);
}

export default function BackpackWeightCalculator({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [bodyWeightKg, setBodyWeightKg] = useState<number>(72);
  const [duration, setDuration] = useState<TripDuration>("travesia");
  const [climate, setClimate] = useState<TripClimate>("3-estaciones");
  const [routeType, setRouteType] = useState<RouteType>("albergues");
  const [items, setItems] = useState<PackItem[]>(() =>
    buildPresetItems("travesia", "3-estaciones", "albergues")
  );
  const [newName, setNewName] = useState("");
  const [newGrams, setNewGrams] = useState("250");
  const [newCat, setNewCat] = useState<GearCategoryKey>("ropa");
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [liveUpgradeMap, setLiveUpgradeMap] = useState<Record<string, LiveAmazonProduct>>({});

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

  const applyProfile = (d: TripDuration, c: TripClimate, r: RouteType) => {
    setDuration(d);
    setClimate(c);
    setRouteType(r);
    setItems(buildPresetItems(d, c, r));
  };

  useEffect(() => {
    const onPrefill = (ev: Event) => {
      const detail = (ev as CustomEvent<{
        routeType?: RouteType;
        duration?: TripDuration;
        climate?: TripClimate;
      }>).detail;
      if (!detail) return;
      const nextD = detail.duration || duration;
      const nextC = detail.climate || climate;
      const nextR = detail.routeType || routeType;
      applyProfile(nextD, nextC, nextR);
    };
    window.addEventListener(PREFILL_CALCULATOR_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_CALCULATOR_EVENT, onPrefill);
  }, [duration, climate, routeType]);

  const totals = useMemo(() => {
    const byCategory: Record<GearCategoryKey, number> = {
      "big-three": 0,
      "cocina-agua": 0,
      ropa: 0,
      "bastones-luz": 0,
      "higiene-botiquin": 0,
      consumibles: 0,
    };
    let baseGrams = 0;
    let consumableGrams = 0;

    for (const it of items) {
      if (!it.enabled) continue;
      const subtotal = Math.max(0, it.grams) * Math.max(1, it.qty);
      byCategory[it.category] += subtotal;
      if (it.category === "consumibles") consumableGrams += subtotal;
      else baseGrams += subtotal;
    }

    const totalGrams = baseGrams + consumableGrams;
    const pctBody = bodyWeightKg > 0 ? (totalGrams / 1000 / bodyWeightKg) * 100 : 0;
    const maxRecommendedPct = routeType === "autonomo" ? 15 : 10;
    const maxRecommendedKg = (bodyWeightKg * maxRecommendedPct) / 100;

    const status =
      pctBody <= maxRecommendedPct
        ? {
            label: "Óptimo para tu espalda",
            badgeBg: "bg-emerald-100 text-emerald-900 border-emerald-300",
            desc: `Cumples el límite ergonómico del ${maxRecommendedPct}% (${maxRecommendedKg.toFixed(1)} kg máx. para ${bodyWeightKg} kg).`,
          }
        : pctBody <= maxRecommendedPct + 4
          ? {
              label: "Peso moderado — mejorable",
              badgeBg: "bg-amber-100 text-amber-900 border-amber-300",
              desc: `Superas ligeramente el ${maxRecommendedPct}% ideal. Revisa las alternativas ultraligeras abajo para recortar kilos.`,
            }
          : {
              label: "Sobrecarga articular detectada",
              badgeBg: "bg-rose-100 text-rose-900 border-rose-300",
              desc: `Cargas ${pctBody.toFixed(1)}% de tu peso corporal. Reduce Los 3 Grandes o agua muerta para evitar lesiones en rodillas y lumbares.`,
            };

    const baseTier =
      baseGrams < 4500
        ? "Ultralight (< 4.5 kg)"
        : baseGrams <= 8000
          ? "Lightweight (4.5–8 kg)"
          : "Tradicional (> 8 kg)";

    return {
      byCategory,
      baseGrams,
      consumableGrams,
      totalGrams,
      pctBody,
      maxRecommendedPct,
      maxRecommendedKg,
      status,
      baseTier,
    };
  }, [items, bodyWeightKg, routeType]);

  // Compute smart lighter Amazon upgrades based on user's heaviest active items
  const smartUpgrades = useMemo(() => {
    const suggestions: Array<{
      itemName: string;
      currentGrams: number;
      alt: (typeof LIGHTER_ALTERNATIVES)[number];
      savedGrams: number;
    }> = [];

    for (const it of items) {
      if (!it.enabled || !it.upgradeSlot) continue;
      const alt = LIGHTER_ALTERNATIVES.find((a) => a.slot === it.upgradeSlot);
      if (!alt) continue;
      const currentTotal = it.grams * it.qty;
      const savedGrams = currentTotal - alt.weightGrams;
      if (savedGrams >= 40) {
        suggestions.push({
          itemName: it.name,
          currentGrams: currentTotal,
          alt,
          savedGrams,
        });
      }
    }

    return suggestions.sort((a, b) => b.savedGrams - a.savedGrams);
  }, [items]);

  const totalPotentialSavedGrams = useMemo(
    () => smartUpgrades.reduce((acc, s) => acc + s.savedGrams, 0),
    [smartUpgrades]
  );

  const visibleUpgradeQueriesKey = useMemo(
    () =>
      smartUpgrades
        .slice(0, 5)
        .map((u) => u.alt.queryES)
        .join("|"),
    [smartUpgrades]
  );

  useEffect(() => {
    if (region !== "ES" || !visibleUpgradeQueriesKey) {
      setLiveUpgradeMap({});
      return;
    }

    const queries = visibleUpgradeQueriesKey.split("|").filter(Boolean);
    let cancelled = false;
    fetchAmazonBundle({ searchQueries: queries, country: "ES" }).then((bundle) => {
      if (cancelled || !bundle.live) return;
      const next: Record<string, LiveAmazonProduct> = {};
      for (const q of queries) {
        const best = pickBestSearchProduct(bundle.searches[q]);
        if (best) next[q] = best;
      }
      setLiveUpgradeMap(next);
    });

    return () => {
      cancelled = true;
    };
  }, [region, visibleUpgradeQueriesKey]);

  const upgradesFetchedAt = useMemo(() => {
    if (region !== "ES") return "";
    const first = Object.values(liveUpgradeMap).find(
      (it) => isLivePriceEligible("ES", it) && Boolean(it.fetched_at)
    );
    return first ? formatAmazonFetchedAt(first.fetched_at) : "";
  }, [region, liveUpgradeMap]);

  const toggleItem = (id: string) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, enabled: !it.enabled } : it)));
  };

  const updateGrams = (id: string, val: string) => {
    const num = Math.max(0, Math.min(20000, Number(val) || 0));
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, grams: num } : it)));
  };

  const removeCustomItem = (id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  const handleAddCustom = (e: FormEvent) => {
    e.preventDefault();
    const clean = newName.trim();
    const g = Math.max(1, Math.min(15000, Number(newGrams) || 0));
    if (!clean || g <= 0) return;
    setItems((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        name: clean,
        category: newCat,
        grams: g,
        qty: 1,
        enabled: true,
      },
    ]);
    setNewName("");
    setNewGrams("200");
  };

  const applyUpgradeToCalculator = (slot: string, newWeightGrams: number, newLabel: string) => {
    setItems((prev) =>
      prev.map((it) =>
        it.upgradeSlot === slot
          ? { ...it, name: `${newLabel} (Optimizado)`, grams: newWeightGrams, qty: 1 }
          : it
      )
    );
  };

  return (
    <section
      id="calculadora-peso"
      className="scroll-mt-20 border-b border-[#e2d5c3] bg-[#faf5ee] py-12 sm:py-20"
    >
      <div className="wrap">
        <div className="reveal max-w-3xl">
          <span className="font-script-note text-2xl font-bold text-[#c66b38]">
            herramienta interactiva gratuita · cálculo en tiempo real
          </span>
          <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#1e271f] sm:text-5xl">
            Calculadora de Peso de Mochila y Alternativas Ultraligeras
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#465447]">
            Configura tu perfil de ruta, ajusta los gramos de cada objeto o añade los tuyos. Te decimos si cumples la regla del 10%–15% y qué modelos reales en Amazon te quitan más peso de la espalda.
          </p>
        </div>

        {/* Step 1: Trip & Hiker Configuration Bar */}
        <div className="mt-8 rounded-[2rem] border border-[#e2d5c3] bg-white p-5 sm:p-7 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label
                htmlFor="cpmm-body-weight"
                className="block font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#6c776b]"
              >
                Tu peso corporal (kg)
              </label>
              <div className="mt-2 flex items-center gap-2">
                <input
                  id="cpmm-body-weight"
                  type="number"
                  min={35}
                  max={150}
                  value={bodyWeightKg}
                  onChange={(e) => setBodyWeightKg(Math.max(35, Math.min(150, Number(e.target.value) || 70)))}
                  className="w-24 rounded-2xl border border-[#e2d5c3] bg-[#faf5ee] px-3.5 py-2.5 font-display text-lg font-black text-[#1e271f] outline-none focus:border-[#1e271f]"
                />
                <span className="text-xs font-semibold text-[#465447]">
                  Límite ideal ({totals.maxRecommendedPct}%):{" "}
                  <strong className="text-[#1e271f]">{totals.maxRecommendedKg.toFixed(1)} kg</strong>
                </span>
              </div>
            </div>

            <div>
              <span className="block font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#6c776b]">
                Duración del viaje
              </span>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {(
                  [
                    ["1-dia", "1 Día"],
                    ["fin-de-semana", "2–3 Días"],
                    ["travesia", "4–7+ Días"],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => applyProfile(val, climate, routeType)}
                    className={`rounded-full px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                      duration === val
                        ? "bg-[#1e271f] text-[#faf5ee]"
                        : "bg-[#f4ebdf] text-[#465447] hover:bg-[#e4be99]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#6c776b]">
                Clima / Estación
              </span>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {(
                  [
                    ["verano", "Verano"],
                    ["3-estaciones", "3 Estaciones"],
                    ["frio", "Frío / Montaña"],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => applyProfile(duration, val, routeType)}
                    className={`rounded-full px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                      climate === val
                        ? "bg-[#1e271f] text-[#faf5ee]"
                        : "bg-[#f4ebdf] text-[#465447] hover:bg-[#e4be99]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#6c776b]">
                Tipo de recorrido
              </span>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {(
                  [
                    ["albergues", "Albergues / Camino"],
                    ["autonomo", "Acampada Tienda"],
                    ["fast-hiking", "Fast Hiking UL"],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => applyProfile(duration, climate, val)}
                    className={`rounded-full px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                      routeType === val
                        ? "bg-[#1e271f] text-[#faf5ee]"
                        : "bg-[#f4ebdf] text-[#465447] hover:bg-[#e4be99]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Telemetry Summary Strip */}
          <div className="mt-6 grid gap-3 rounded-3xl bg-[#1e271f] p-5 text-[#faf5ee] sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#e4be99]">
                Peso Total en Espalda
              </p>
              <p className="mt-1 font-display text-3xl font-black text-white">
                {formatKg(totals.totalGrams)} kg
              </p>
              <p className="font-mono text-[11px] text-[#e2d5c3]">
                {totals.totalGrams.toLocaleString("es-ES")} gramos totales
              </p>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#e4be99]">
                Peso Base (Sin Agua/Comida)
              </p>
              <p className="mt-1 font-display text-3xl font-black text-white">
                {formatKg(totals.baseGrams)} kg
              </p>
              <p className="font-mono text-[11px] text-[#e2d5c3]">{totals.baseTier}</p>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#e4be99]">
                Consumibles (Agua + Comida)
              </p>
              <p className="mt-1 font-display text-3xl font-black text-white">
                {formatKg(totals.consumableGrams)} kg
              </p>
              <p className="font-mono text-[11px] text-[#e2d5c3]">
                {totals.consumableGrams.toLocaleString("es-ES")} g variables en ruta
              </p>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#e4be99]">
                % Sobre Tu Peso Corporal
              </p>
              <p className="mt-1 font-display text-3xl font-black text-white">
                {totals.pctBody.toFixed(1)}%
              </p>
              <span
                className={`mt-1 inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold ${totals.status.badgeBg}`}
              >
                {totals.status.label}
              </span>
            </div>
          </div>

          {/* Visual Category Breakdown Bar */}
          <div className="mt-4">
            <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-[#f4ebdf]">
              {GEAR_CATEGORIES.map((cat) => {
                const g = totals.byCategory[cat.key];
                const pct = totals.totalGrams > 0 ? (g / totals.totalGrams) * 100 : 0;
                if (pct <= 0.5) return null;
                return (
                  <div
                    key={cat.key}
                    style={{ width: `${pct}%`, backgroundColor: cat.color }}
                    title={`${cat.label}: ${formatKg(g)} kg (${pct.toFixed(0)}%)`}
                  />
                );
              })}
            </div>
            <div className="mt-2.5 flex flex-wrap gap-3 text-[11px] font-semibold text-[#465447]">
              {GEAR_CATEGORIES.map((cat) => {
                const g = totals.byCategory[cat.key];
                if (g === 0) return null;
                return (
                  <span key={cat.key} className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                    <span>
                      {cat.icon} {formatKg(g)} kg
                    </span>
                  </span>
                );
              })}
            </div>
            <p className="mt-2 text-xs font-medium text-[#465447]">{totals.status.desc}</p>
          </div>
        </div>

        {/* Step 2: Interactive Item Weight List + Smart Lighter Upgrades */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Left: Editable Gear Checklist by Category */}
          <div className="space-y-4 lg:col-span-7">
            {GEAR_CATEGORIES.map((cat) => {
              const catItems = items.filter((it) => it.category === cat.key);
              if (catItems.length === 0) return null;
              return (
                <div
                  key={cat.key}
                  className="rounded-3xl border border-[#e2d5c3] bg-white p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between border-b border-[#ede2d4] pb-2.5">
                    <h3 className="font-display text-base font-black text-[#1e271f]">
                      {cat.icon} {cat.label}
                    </h3>
                    <span className="font-mono text-xs font-extrabold text-[#c66b38]">
                      {formatKg(totals.byCategory[cat.key])} kg
                    </span>
                  </div>

                  <ul className="mt-3 divide-y divide-[#f3eadf]">
                    {catItems.map((it) => (
                      <li
                        key={it.id}
                        className={`flex flex-wrap items-center justify-between gap-2 py-2.5 ${
                          it.enabled ? "" : "opacity-45"
                        }`}
                      >
                        <label className="flex flex-1 cursor-pointer items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#1e271f]">
                          <input
                            type="checkbox"
                            checked={it.enabled}
                            onChange={() => toggleItem(it.id)}
                            className="h-4 w-4 accent-[#1e271f] cursor-pointer"
                          />
                          <span>{it.name}</span>
                        </label>

                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            min={0}
                            max={15000}
                            step={10}
                            value={it.grams}
                            onChange={(e) => updateGrams(it.id, e.target.value)}
                            aria-label={`Peso en gramos de ${it.name}`}
                            className="w-20 rounded-xl border border-[#e2d5c3] bg-[#faf5ee] px-2.5 py-1 text-right font-mono text-xs font-bold text-[#1e271f]"
                          />
                          <span className="font-mono text-[11px] font-bold text-[#6c776b]">g</span>
                          {it.id.startsWith("custom-") && (
                            <button
                              type="button"
                              onClick={() => removeCustomItem(it.id)}
                              aria-label="Eliminar artículo"
                              className="text-xs font-bold text-rose-700 hover:underline cursor-pointer"
                            >
                              ✕
                            </button>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}

            {/* Add custom gear item form */}
            <form
              onSubmit={handleAddCustom}
              className="rounded-3xl border border-dashed border-[#1e271f]/30 bg-[#f4ebdf]/70 p-4 sm:p-5"
            >
              <p className="font-display text-sm font-black text-[#1e271f]">
                + Añadir artículo propio a tu mochila
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-12">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Ej: Cámara compacta, crampones, café..."
                  className="rounded-2xl border border-[#e2d5c3] bg-white px-3.5 py-2 text-xs text-[#1e271f] sm:col-span-5"
                />
                <select
                  value={newCat}
                  onChange={(e) => setNewCat(e.target.value as GearCategoryKey)}
                  className="rounded-2xl border border-[#e2d5c3] bg-white px-3 py-2 text-xs text-[#1e271f] sm:col-span-3"
                >
                  {GEAR_CATEGORIES.map((c) => (
                    <option key={c.key} value={c.key}>
                      {c.icon} {c.label.split("(")[0].trim()}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min={1}
                  max={10000}
                  value={newGrams}
                  onChange={(e) => setNewGrams(e.target.value)}
                  placeholder="g"
                  className="rounded-2xl border border-[#e2d5c3] bg-white px-3 py-2 font-mono text-xs text-[#1e271f] sm:col-span-2"
                />
                <button
                  type="submit"
                  className="rounded-2xl bg-[#1e271f] px-4 py-2 text-xs font-extrabold text-[#faf5ee] hover:bg-[#314033] sm:col-span-2 cursor-pointer"
                >
                  Sumar
                </button>
              </div>
            </form>
          </div>

          {/* Right: Smart Lighter Alternatives Engine */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-[2rem] border-2 border-[#1e271f] bg-white p-5 sm:p-6 shadow-sm">
              <span className="font-script-note text-2xl font-bold text-[#c66b38]">
                comparador automático de ahorro
              </span>
              <h3 className="mt-1 font-display text-2xl font-black text-[#1e271f]">
                Alternativas Más Ligeras en Amazon
              </h3>

              {smartUpgrades.length > 0 ? (
                <>
                  <div className="mt-3 rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5">
                    <p className="text-xs font-semibold text-emerald-950">
                      Optimizando tus {smartUpgrades.length} puntos más pesados podrías ahorrar hasta{" "}
                      <strong className="font-mono text-sm text-emerald-900">
                        −{formatKg(totalPotentialSavedGrams)} kg ({totalPotentialSavedGrams.toLocaleString("es-ES")} g)
                      </strong>{" "}
                      en tu espalda.
                    </p>
                  </div>

                  <div className="mt-4 space-y-3.5">
                    {smartUpgrades.slice(0, 5).map(({ itemName, currentGrams, alt, savedGrams }) => {
                      const live = region === "ES" ? liveUpgradeMap[alt.queryES] : undefined;
                      const showPrice = isLivePriceEligible(region, live);
                      const imgUrl =
                        region === "ES"
                          ? live?.image_medium_url || live?.image_large_url || null
                          : null;

                      return (
                        <div
                          key={alt.slot}
                          className="rounded-2xl border border-[#e2d5c3] bg-[#faf5ee]/75 p-4"
                        >
                          <div className="flex items-start justify-between gap-2.5">
                            {imgUrl && (
                              <a
                                href={live?.detail_page_url || undefined}
                                target="_blank"
                                rel="nofollow sponsored noopener noreferrer"
                                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#e2d5c3] bg-white p-1"
                              >
                                <img
                                  src={imgUrl}
                                  alt={alt.productName}
                                  loading="lazy"
                                  className="max-h-full max-w-full object-contain"
                                />
                              </a>
                            )}
                            <div className="min-w-0 flex-1">
                              <span className="font-mono text-[10px] font-extrabold uppercase text-[#6c776b]">
                                Sustituye: {itemName} ({currentGrams} g)
                              </span>
                              <p className="mt-0.5 font-display text-sm font-black text-[#1e271f]">
                                {alt.productName}
                              </p>
                              {showPrice && live && !live.is_out_of_stock && (
                                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                                  <span className="font-mono text-xs font-black text-[#1e271f]">
                                    {live.price_display}
                                  </span>
                                  {live.list_price_display &&
                                    live.list_price_display !== live.price_display && (
                                      <span className="font-mono text-[10px] text-[#6c776b] line-through">
                                        {live.list_price_display}
                                      </span>
                                    )}
                                  {live.savings_percentage && live.savings_percentage > 0 && (
                                    <span className="rounded-full bg-emerald-700 px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-white">
                                      -{live.savings_percentage}%
                                    </span>
                                  )}
                                  {live.in_stock && (
                                    <span className="text-[10px] font-extrabold text-emerald-700">
                                      ✓ En stock
                                    </span>
                                  )}
                                </div>
                              )}
                              {region === "ES" && live?.is_out_of_stock && (
                                <span className="mt-1 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                                  Temporalmente sin stock
                                </span>
                              )}
                            </div>
                            <span className="shrink-0 rounded-full bg-emerald-900 px-2.5 py-1 font-mono text-[11px] font-extrabold text-white">
                              −{savedGrams} g
                            </span>
                          </div>

                          <p className="mt-2 text-xs leading-relaxed text-[#465447]">{alt.reason}</p>

                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                applyUpgradeToCalculator(alt.slot, alt.weightGrams, alt.productName)
                              }
                              className="rounded-full border border-[#1e271f]/25 bg-white px-3 py-1.5 text-[11px] font-extrabold text-[#1e271f] hover:bg-[#e4be99] transition-colors cursor-pointer"
                            >
                              Simular ({alt.weightGrams} g)
                            </button>

                            {publishedSet.has(alt.relatedSlug) && (
                              <Link
                                href={`/${alt.relatedSlug}/`}
                                className="rounded-full bg-[#f4ebdf] px-3 py-1.5 text-[11px] font-extrabold text-[#1e271f] hover:underline"
                              >
                                Ver análisis →
                              </Link>
                            )}

                            <AmazonButton
                              queryES={alt.queryES}
                              queryUS={alt.queryUS}
                              liveUrl={live?.detail_page_url}
                              livePriceDisplay={showPrice ? live?.price_display : null}
                              isLive={Boolean(live)}
                              regionOverride={region}
                              label="Ver en Amazon"
                              compact
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {upgradesFetchedAt && (
                    <p className="mt-3 text-[10px] text-[#6c776b]">
                      Precios de Amazon.es actualizados el {upgradesFetchedAt} (sujetos a cambios).
                    </p>
                  )}
                </>
              ) : (
                <div className="mt-4 rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-xs font-semibold text-emerald-950">
                  ¡Excelente configuración ultraligera! Todos tus componentes principales ya igualan o mejoran las referencias ultraligeras de nuestra base de datos.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
