"use client";

import { useEffect, useRef, useState } from "react";

const BENEFIT_CARDS = [
  {
    tilt: "juno-tilt-left",
    icon: "⚖️",
    title: "REGLA DEL 10%",
    doodle: "squiggle",
    text: "Para el Camino de Santiago o rutas de refugios, nunca superes el 10% de tu peso corporal (7 kg si pesas 70 kg). En trekking autónomo con tienda, mantente bajo el 15% para proteger lumbares y rodillas.",
  },
  {
    tilt: "juno-tilt-right",
    icon: "🎒",
    title: "LOS 3 GRANDES",
    doodle: "zigzag",
    text: "Mochila, sistema de sueño (saco + esterilla) y tienda concentran entre el 60% y el 70% de tu peso base. Optimizar solo esos tres pilares recorta de golpe entre 2.5 y 4 kilogramos.",
  },
  {
    tilt: "juno-tilt-left",
    icon: "🧭",
    title: "CENTRO DE GRAVEDAD",
    doodle: "heart",
    text: "Coloca el saco abajo, el agua y la comida pegados a la espalda a la altura de los omóplatos, y los accesorios ligeros en el exterior y tapa. Un buen reparto se siente 2 kilos más liviano.",
  },
  {
    tilt: "juno-tilt-right",
    icon: "💧",
    title: "MULTIFUNCIÓN REAL",
    doodle: "cross",
    text: "Un filtro Sawyer Squeeze de 85 g evita cargar 2 litros extra de agua (2 kg). Un poncho cubremochila sustituye funda y chaqueta, y tus bastones montan la tienda o descargan las bajadas.",
  },
];

function Doodle({ type }: { type: string }) {
  if (type === "squiggle") {
    return (
      <svg width="42" height="12" viewBox="0 0 42 12" fill="none" aria-hidden="true">
        <path d="M2 7C8 2 14 10 20 6C26 2 32 10 40 5" stroke="#1E271F" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "zigzag") {
    return (
      <svg width="40" height="12" viewBox="0 0 40 12" fill="none" aria-hidden="true">
        <path d="M2 10L9 2L16 10L23 2L30 10L38 2" stroke="#1E271F" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === "heart") {
    return (
      <svg width="24" height="20" viewBox="0 0 24 20" fill="none" aria-hidden="true">
        <path d="M12 17.5C12 17.5 3 12 3 6.5C3 3.8 5.2 2 7.6 2C9.4 2 11 3 12 4.6C13 3 14.6 2 16.4 2C18.8 2 21 3.8 21 6.5C21 12 12 17.5 12 17.5Z" stroke="#1E271F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 4L16 16M16 4L4 16" stroke="#1E271F" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export default function StickyBackpackScrollSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [tiltDeg, setTiltDeg] = useState(-7);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height + window.innerHeight;
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / total));
      setTiltDeg(Math.sin(progress * Math.PI * 2) * 10);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      id="reglas-peso"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#faf5ee] py-16 sm:py-24"
    >
      {/* Flowing Pure White Wave Path (Juno signature) */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M-40 120 C 320 40, 480 340, 740 380 C 1020 420, 1180 180, 1480 260"
          stroke="#FFFFFF"
          strokeWidth="72"
          strokeLinecap="round"
          fill="none"
          opacity="0.9"
        />
        <path
          d="M-60 660 C 280 560, 560 820, 860 720 C 1140 620, 1280 780, 1500 710"
          stroke="#FFFFFF"
          strokeWidth="62"
          strokeLinecap="round"
          fill="none"
          opacity="0.88"
        />
      </svg>

      <div className="wrap relative z-10">
        <div className="mb-10 text-center">
          <span className="font-script-note text-2xl font-bold text-[#c66b38]">
            ingeniería de equipaje para caminar sin dolor
          </span>
          <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#1e271f] sm:text-5xl">
            4 Claves que Aligeran tu Espalda
          </h2>
        </div>

        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Alternating Cards */}
          <div className="space-y-8 lg:col-span-4 lg:space-y-24 lg:pt-4">
            {[BENEFIT_CARDS[0], BENEFIT_CARDS[2]].map((card) => (
              <div
                key={card.title}
                className={`${card.tilt} rounded-[2rem] bg-[#e4be99] p-6 sm:p-7 shadow-[0_18px_40px_-20px_rgba(30,39,31,0.28)]`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl shadow-xs">
                  {card.icon}
                </div>
                <h3 className="mt-4 font-display text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
                  {card.title}
                </h3>
                <div className="mt-2">
                  <Doodle type={card.doodle} />
                </div>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[#1e271f]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>

          {/* Center Sticky Swaying Pack */}
          <div className="hidden lg:col-span-4 lg:flex lg:justify-center">
            <div className="sticky top-28 flex flex-col items-center">
              <div
                className="transition-transform duration-150 ease-out"
                style={{ transform: `rotate(${tiltDeg.toFixed(2)}deg)` }}
              >
                <svg
                  width="195"
                  height="300"
                  viewBox="0 0 195 300"
                  fill="none"
                  aria-hidden="true"
                  className="drop-shadow-[0_28px_32px_rgba(30,39,31,0.22)]"
                >
                  <defs>
                    <linearGradient id="stickyTerracotta" x1="35" y1="20" x2="155" y2="85" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#D67C46" />
                      <stop offset="100%" stopColor="#9A4820" />
                    </linearGradient>
                    <linearGradient id="stickyForest" x1="35" y1="90" x2="160" y2="270" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#385440" />
                      <stop offset="50%" stopColor="#213326" />
                      <stop offset="100%" stopColor="#141E17" />
                    </linearGradient>
                  </defs>
                  <rect x="74" y="14" width="46" height="14" rx="7" stroke="#1E271F" strokeWidth="4" fill="none" />
                  <path d="M52 38C52 30 59 24 68 24H126C135 24 142 30 142 38V76H52V38Z" fill="url(#stickyTerracotta)" />
                  <path d="M38 78C38 66 47 58 58 58H136C147 58 156 66 156 78V252C156 266 144 278 130 278H64C50 278 38 266 38 252V78Z" fill="url(#stickyForest)" />
                  <rect x="38" y="106" width="118" height="8" fill="#E4BE99" opacity="0.85" />
                  <text x="97" y="156" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontSize="22" fontWeight="900">
                    ≤ 10%
                  </text>
                  <text x="97" y="184" textAnchor="middle" fill="#E4BE99" fontFamily="monospace" fontSize="10" fontWeight="700">
                    REGLA BIOMECÁNICA
                  </text>
                  <text x="97" y="218" textAnchor="middle" fill="#FAF5EE" fontFamily="sans-serif" fontSize="13" fontWeight="800">
                    cuantopesamimochila
                  </text>
                </svg>
              </div>
              <p className="mt-4 font-script-note text-2xl font-bold text-[#1e271f]">
                menos peso, más kilómetros
              </p>
            </div>
          </div>

          {/* Right Alternating Cards */}
          <div className="space-y-8 lg:col-span-4 lg:space-y-24 lg:pt-20">
            {[BENEFIT_CARDS[1], BENEFIT_CARDS[3]].map((card) => (
              <div
                key={card.title}
                className={`${card.tilt} rounded-[2rem] bg-[#e4be99] p-6 sm:p-7 shadow-[0_18px_40px_-20px_rgba(30,39,31,0.28)]`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl shadow-xs">
                  {card.icon}
                </div>
                <h3 className="mt-4 font-display text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
                  {card.title}
                </h3>
                <div className="mt-2">
                  <Doodle type={card.doodle} />
                </div>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[#1e271f]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
