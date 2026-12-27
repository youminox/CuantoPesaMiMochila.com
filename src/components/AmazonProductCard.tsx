"use client";

import type { ArticleProduct } from "@/lib/types";
import AmazonButton from "@/components/AmazonButton";

export default function AmazonProductCard({
  product,
  index,
}: {
  product: ArticleProduct;
  index?: number;
}) {
  return (
    <article className="cpmm-card rounded-3xl border border-[#e2d5c3] bg-white p-5 sm:p-6 shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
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
            {product.priceRange && (
              <span className="inline-flex rounded-full border border-[#e2d5c3] bg-[#faf5ee] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#465447]">
                {product.priceRange}
              </span>
            )}
          </div>
          <h3 className="mt-2.5 font-display text-xl font-black tracking-tight text-[#1e271f]">
            {product.name}
          </h3>
          <p className="mt-1 text-xs font-semibold text-[#c66b38]">
            Ideal para: <span className="text-[#1e271f]">{product.bestFor}</span>
          </p>
        </div>

        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={product.asinES}
          asinUS={product.asinUS}
        />
      </div>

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
          Enlace de afiliado Amazon con detección automática España / USA-Latam
        </span>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={product.asinES}
          asinUS={product.asinUS}
          compact
        />
      </div>
    </article>
  );
}
