"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  detectUserAmazonRegion,
  setUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("cpmm-region-change", onChange);
    return () => window.removeEventListener("cpmm-region-change", onChange);
  }, []);

  const toggleRegion = (next: AmazonStoreRegion) => {
    setRegion(next);
    setUserAmazonRegion(next);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#1e271f]/10 bg-[#faf5ee]/92 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1e271f] text-sm font-black text-[#e4be99] shadow-sm transition-transform group-hover:scale-105">
            🎒
          </span>
          <span className="font-display text-lg sm:text-xl font-black tracking-tight text-[#1e271f] lowercase">
            cuantopesamimochila<span className="text-[#c66b38]">.com</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          <Link
            href="/calculadora/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#1e271f] hover:bg-[#e4be99]/45 transition-colors"
          >
            Calculadora de Peso
          </Link>
          <Link
            href="/categoria/mochilas-senderismo-trekking/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#465447] hover:bg-[#e4be99]/45 hover:text-[#1e271f] transition-colors"
          >
            Mochilas
          </Link>
          <Link
            href="/categoria/sacos-dormir-descanso/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#465447] hover:bg-[#e4be99]/45 hover:text-[#1e271f] transition-colors"
          >
            Sacos y Esterillas
          </Link>
          <Link
            href="/categoria/tiendas-refugios-ultraligeros/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#465447] hover:bg-[#e4be99]/45 hover:text-[#1e271f] transition-colors"
          >
            Tiendas UL
          </Link>
          <Link
            href="/categoria/bastones-iluminacion-orientacion/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#465447] hover:bg-[#e4be99]/45 hover:text-[#1e271f] transition-colors"
          >
            Bastones y Luz
          </Link>
          <Link
            href="/guias/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#465447] hover:bg-[#e4be99]/45 hover:text-[#1e271f] transition-colors"
          >
            Guías
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="inline-flex items-center rounded-full border border-[#1e271f]/15 bg-[#f4ebdf] p-0.5 text-[11px] font-bold"
            role="group"
            aria-label="Tienda Amazon preferida"
          >
            <button
              type="button"
              onClick={() => toggleRegion("ES")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                region === "ES"
                  ? "bg-[#1e271f] text-[#faf5ee]"
                  : "text-[#465447] hover:text-[#1e271f]"
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => toggleRegion("US")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                region === "US"
                  ? "bg-[#1e271f] text-[#faf5ee]"
                  : "text-[#465447] hover:text-[#1e271f]"
              }`}
            >
              US/Latam
            </button>
          </div>

          <button
            type="button"
            onClick={() => openChat()}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#1e271f] px-4 py-2 text-xs font-extrabold text-[#faf5ee] hover:bg-[#314033] transition-colors cursor-pointer"
          >
            <span>💬</span>
            <span>Asesor</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Abrir menú"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1e271f]/15 bg-white text-sm font-bold text-[#1e271f] lg:hidden cursor-pointer"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#1e271f]/10 bg-[#faf5ee] px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-2 text-sm font-bold text-[#1e271f]">
            <Link href="/calculadora/" onClick={() => setMenuOpen(false)} className="rounded-xl bg-[#e4be99]/50 px-3.5 py-2.5">
              ⚖️ Calculadora de Peso de Mochila
            </Link>
            <Link href="/categoria/mochilas-senderismo-trekking/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🎒 Mochilas de Senderismo y Trekking
            </Link>
            <Link href="/categoria/sacos-dormir-descanso/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🛌 Sacos de Dormir y Esterillas
            </Link>
            <Link href="/categoria/tiendas-refugios-ultraligeros/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              ⛺ Tiendas Ultraligeras y Vivac
            </Link>
            <Link href="/categoria/bastones-iluminacion-orientacion/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🥾 Bastones y Frontales
            </Link>
            <Link href="/categoria/hidratacion-filtros-botellas/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              💧 Filtros de Agua y Botellas
            </Link>
            <Link href="/categoria/cocina-hornillos-utensilios/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🔥 Hornillos y Titanio
            </Link>
            <Link href="/categoria/organizacion-accesorios-ultraligeros/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              ⚖️ Bolsas Estancas y Organización
            </Link>
            <Link href="/categoria/calculadora-peso-planificacion/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🗺️ Regla del 10% y Listas por Ruta
            </Link>
            <Link href="/guias/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              📚 Todas las Guías
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
