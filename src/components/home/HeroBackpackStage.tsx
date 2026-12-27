"use client";

import Link from "next/link";
import { scrollToCalculator } from "@/lib/chat-constants";

export default function HeroBackpackStage({
  activeCount,
  imagesCount,
}: {
  activeCount: number;
  imagesCount: number;
}) {
  return (
    <section className="juno-hero pt-6 pb-10 sm:pt-10 sm:pb-14">
      <div className="wrap relative z-10">
        {/* Oversized lowercase Juno wordmark */}
        <div className="text-center">
          <p className="font-display text-3xl font-black tracking-[-0.05em] text-[#1e271f] lowercase sm:text-6xl">
            cuantopesamimochila
          </p>
          <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#465447]">
            Calculadora de Peso Base · Equipamiento Ultraligero &amp; Comparativas Amazon
          </p>
        </div>

        {/* Main 2-column Juno composition */}
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Visual Centerpiece: Animated White Ring + Floating 3D Ultralight Pack SVG + 3 Cream Stat Badges */}
          <div className="relative mx-auto flex w-full max-w-[440px] items-center justify-center py-6 lg:col-span-6">
            <div className="pointer-events-none absolute -top-2 left-2 z-20 sm:left-4">
              <p className="font-script-note text-xl font-bold leading-none text-[#1e271f] sm:text-2xl">
                Cada gramo cuenta.
                <br />
                Tu espalda lo nota.
              </p>
              <svg
                width="54"
                height="44"
                viewBox="0 0 54 44"
                fill="none"
                className="mt-1 ml-6 text-[#1e271f]"
                aria-hidden="true"
              >
                <path
                  d="M8 4C18 14 26 24 22 38M22 38L14 31M22 38L31 32"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="relative flex h-[310px] w-[310px] items-center justify-center sm:h-[385px] sm:w-[385px]">
              <svg
                viewBox="0 0 400 400"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="176"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="12"
                  className="juno-ring-stroke"
                />
              </svg>

              {/* Centerpiece Tilted Technical Ultralight Trekking Pack SVG */}
              <div className="juno-pack-float relative z-10 flex items-center justify-center">
                <svg
                  width="245"
                  height="315"
                  viewBox="0 0 245 315"
                  fill="none"
                  role="img"
                  aria-label="Ilustración 3D técnica de mochila ultraligera de senderismo con etiqueta de peso base"
                  className="drop-shadow-[0_24px_30px_rgba(30,39,31,0.28)]"
                >
                  <defs>
                    <linearGradient id="packForest" x1="55" y1="60" x2="185" y2="260" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#3D5A45" />
                      <stop offset="48%" stopColor="#273B2D" />
                      <stop offset="100%" stopColor="#162119" />
                    </linearGradient>
                    <linearGradient id="packTerracotta" x1="60" y1="32" x2="180" y2="95" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#D67C46" />
                      <stop offset="55%" stopColor="#B85D2F" />
                      <stop offset="100%" stopColor="#8E431E" />
                    </linearGradient>
                    <linearGradient id="poleCarbon" x1="194" y1="30" x2="210" y2="285" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#4B554D" />
                      <stop offset="100%" stopColor="#1A201B" />
                    </linearGradient>
                  </defs>

                  {/* Side Folded Carbon Trekking Pole */}
                  <rect x="192" y="42" width="10" height="236" rx="5" fill="url(#poleCarbon)" />
                  <rect x="189" y="40" width="16" height="32" rx="6" fill="#D9A875" />
                  <circle cx="197" cy="264" r="9" fill="#1E271F" stroke="#E4BE99" strokeWidth="2.5" />

                  {/* Top Roll-Top Collar & Buckle */}
                  <path d="M74 44C74 34 82 28 92 28H150C160 28 168 34 168 44V82H74V44Z" fill="url(#packTerracotta)" />
                  <rect x="96" y="18" width="50" height="14" rx="7" stroke="#1E271F" strokeWidth="5" fill="none" />

                  {/* Main Ripstop Pack Body */}
                  <path d="M62 84C62 72 72 64 84 64H158C170 64 180 72 180 84V248C180 264 168 276 152 276H90C74 276 62 264 62 248V84Z" fill="url(#packForest)" />

                  {/* Subtle Ripstop Grid & Specular Highlight */}
                  <path d="M84 70V270M112 70V270M140 70V270M68 118H174M68 158H174M68 198H174" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1" />
                  <rect x="74" y="72" width="14" height="190" rx="7" fill="#FFFFFF" opacity="0.1" />

                  {/* Front Stretch Mesh Pocket */}
                  <path d="M74 146H168V238C168 250 158 260 146 260H96C84 260 74 250 74 238V146Z" fill="#18231B" opacity="0.72" />
                  <path d="M74 146H168" stroke="#E4BE99" strokeWidth="4" />

                  {/* Compression Straps & Buckles */}
                  <rect x="58" y="108" width="126" height="8" rx="4" fill="#1E271F" />
                  <rect x="111" y="104" width="20" height="16" rx="4" fill="#E4BE99" />

                  {/* Hipbelt Wings */}
                  <path d="M40 226C40 218 47 212 56 212H70V256H52C44 256 40 249 40 241V226Z" fill="#2A3E30" stroke="#1E271F" strokeWidth="2" />
                  <path d="M172 212H186C195 212 202 218 202 226V241C202 249 196 256 188 256H172V212Z" fill="#2A3E30" stroke="#1E271F" strokeWidth="2" />

                  {/* Crisp Technical Weight Tag on Pack */}
                  <text x="121" y="136" textAnchor="middle" fill="#FAF5EE" fontFamily="sans-serif" fontSize="14" fontWeight="900" letterSpacing="2">
                    ULTRALIGHT 40L
                  </text>
                  <text x="121" y="190" textAnchor="middle" fill="#FAF5EE" fontFamily="sans-serif" fontSize="29" fontWeight="900" letterSpacing="-1">
                    4.8 kg
                  </text>
                  <text x="121" y="213" textAnchor="middle" fill="#E4BE99" fontFamily="monospace" fontSize="11" fontWeight="700" letterSpacing="1.6">
                    PESO BASE REAL
                  </text>
                  <rect x="93" y="228" width="56" height="4" rx="2" fill="#E4BE99" opacity="0.7" />
                </svg>
              </div>

              {/* 3 Floating Cream Circular Stat Badges */}
              <div className="juno-badge-float-1 absolute -left-2 top-[22%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/80 bg-[#f4ebdf] text-center shadow-lg sm:-left-6 sm:h-24 sm:w-24">
                <span className="font-display text-lg font-black leading-none text-[#1e271f] sm:text-xl">
                  ≤ 10%
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#465447]">
                  peso corporal
                </span>
              </div>

              <div className="juno-badge-float-2 absolute -left-4 top-[52%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/80 bg-[#f4ebdf] text-center shadow-lg sm:-left-8 sm:h-24 sm:w-24">
                <span className="font-display text-lg font-black leading-none text-[#1e271f] sm:text-xl">
                  &lt; 5 kg
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#465447]">
                  base ultralight
                </span>
              </div>

              <div className="juno-badge-float-3 absolute left-6 bottom-[1%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/80 bg-[#f4ebdf] text-center shadow-lg sm:left-4 sm:h-24 sm:w-24">
                <span className="font-display text-lg font-black leading-none text-[#1e271f] sm:text-xl">
                  −3.4 kg
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#465447]">
                  ahorro medio
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Two-Tone Condensed Stacked Display Headline + Wavy Underline + Pill CTAs */}
          <div className="lg:col-span-6">
            <h1 className="font-display text-5xl font-black uppercase leading-[0.93] tracking-[-0.03em] sm:text-7xl">
              <span className="block text-white drop-shadow-[0_2px_10px_rgba(30,39,31,0.08)]">
                TU MOCHILA
              </span>
              <span className="block text-[#1e271f]">MÁS LIGERA</span>
              <span className="block text-[#1e271f]">EN CADA RUTA</span>
            </h1>

            <p className="mt-5 max-w-lg text-base font-medium leading-relaxed text-[#2d382e] sm:text-lg">
              Registra el peso exacto de cada artículo de tu mochila, verifica si cumples la regla del 10% para tu cuerpo y compara alternativas más ligeras de Osprey, Deuter, Naturehike y The North Face según duración, clima y travesía.
            </p>

            {/* Hand-drawn white wavy underline */}
            <svg
              width="190"
              height="14"
              viewBox="0 0 190 14"
              fill="none"
              className="mt-4 text-white"
              aria-hidden="true"
            >
              <path
                d="M3 8C19 2 35 12 51 7C67 2 83 12 99 7C115 2 131 12 147 7C163 2 177 10 187 6"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToCalculator()}
                className="inline-flex items-center gap-3 rounded-full bg-[#1e271f] px-6 py-3.5 text-sm font-extrabold text-[#faf5ee] shadow-lg hover:bg-[#314033] transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e4be99] text-xs font-black text-[#1e271f]">
                  →
                </span>
                <span>Calcular peso de mi mochila</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  scrollToCalculator({
                    routeType: "albergues",
                    duration: "travesia",
                    climate: "3-estaciones",
                  })
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#f4ebdf] px-5 py-3.5 text-sm font-extrabold text-[#1e271f] hover:bg-white transition-colors cursor-pointer"
              >
                <span>Plantilla Camino de Santiago</span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold text-[#2d382e]">
              <span className="rounded-full bg-white/55 px-3 py-1">
                ✓ {activeCount} guías activas hoy
              </span>
              <span className="rounded-full bg-white/55 px-3 py-1">
                ✓ {imagesCount} comparativas visuales Amazon
              </span>
              <span className="rounded-full bg-white/55 px-3 py-1">
                ✓ España y Latinoamérica
              </span>
            </div>
          </div>
        </div>

        {/* Bottom-pinned Juno Pill Navigation Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#1e271f]/12 pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="#calculadora-peso"
              className="rounded-full bg-[#d6aa7e] px-4 py-2 text-xs font-extrabold text-[#1e271f] hover:bg-[#1e271f] hover:text-[#faf5ee] transition-colors"
            >
              Calculadora
            </a>
            <a
              href="#reglas-peso"
              className="rounded-full bg-[#d6aa7e] px-4 py-2 text-xs font-extrabold text-[#1e271f] hover:bg-[#1e271f] hover:text-[#faf5ee] transition-colors"
            >
              Regla del 10%
            </a>
            <a
              href="#perfiles-ruta"
              className="rounded-full bg-[#d6aa7e] px-4 py-2 text-xs font-extrabold text-[#1e271f] hover:bg-[#1e271f] hover:text-[#faf5ee] transition-colors"
            >
              Perfiles de Ruta
            </a>
            <a
              href="#analisis-visuales"
              className="rounded-full bg-[#d6aa7e] px-4 py-2 text-xs font-extrabold text-[#1e271f] hover:bg-[#1e271f] hover:text-[#faf5ee] transition-colors"
            >
              Top 20 Análisis
            </a>
          </div>

          <Link
            href="/calculadora/"
            className="inline-flex items-center gap-2 rounded-full bg-[#f4ebdf] py-1.5 pl-1.5 pr-4 text-xs font-extrabold text-[#1e271f] shadow-xs hover:bg-white transition-colors"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1e271f] text-xs text-[#faf5ee]">
              →
            </span>
            <span>Abrir Calculadora Completa</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
