import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#1e271f]/15 bg-[#1e271f] text-[#f4ebdf]">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e4be99] text-sm font-black text-[#1e271f]">
                🎒
              </span>
              <span className="font-display text-xl font-black tracking-tight text-white lowercase">
                cuantopesamimochila<span className="text-[#e4be99]">.com</span>
              </span>
            </Link>
            <p className="mt-4 text-xs leading-relaxed text-[#e2d5c3]/85">
              Plataforma independiente en español para senderistas, peregrinos y viajeros de aventura: calculadora gramo a gramo del peso de tu mochila, listas de equipamiento ultraligero y comparativas honestas de productos reales en Amazon España y USA/Latinoamérica.
            </p>
            <p className="mt-3 font-mono text-[11px] text-[#e4be99]">
              Amazon ES (charlielingan-21) · Amazon US/Latam (charlielingan-20)
            </p>
          </div>

          <div>
            <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#e4be99]">
              Equipamiento Principal
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#f4ebdf]/85">
              {CLUSTERS.slice(0, 4).map((c) => (
                <li key={c.id}>
                  <Link href={`/categoria/${c.id}/`} className="hover:text-[#e4be99] transition-colors">
                    {c.icon} {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#e4be99]">
              Herramientas y Silos
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#f4ebdf]/85">
              <li>
                <Link href="/calculadora/" className="font-bold text-white hover:text-[#e4be99]">
                  ⚖️ Calculadora de Peso de Mochila
                </Link>
              </li>
              {CLUSTERS.slice(4).map((c) => (
                <li key={c.id}>
                  <Link href={`/categoria/${c.id}/`} className="hover:text-[#e4be99] transition-colors">
                    {c.icon} {c.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/guias/" className="hover:text-[#e4be99] transition-colors">
                  📚 Índice de Guías Publicadas
                </Link>
              </li>
              <li>
                <Link href="/mapa-del-sitio/" className="hover:text-[#e4be99] transition-colors">
                  🧭 Mapa del Sitio
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#e4be99]">
              Transparencia y Legal
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#f4ebdf]/85">
              <li>
                <Link href="/sobre-nosotros/" className="hover:text-[#e4be99] transition-colors">
                  Sobre Nosotros y Metodología
                </Link>
              </li>
              <li>
                <Link href="/carlos-eden-lingan-borja/" className="hover:text-[#e4be99] transition-colors">
                  Propietario Editorial
                </Link>
              </li>
              <li>
                <Link href="/aviso-afiliados-amazon/" className="hover:text-[#e4be99] transition-colors">
                  Aviso de Afiliados de Amazon
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidad/" className="hover:text-[#e4be99] transition-colors">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos-y-condiciones/" className="hover:text-[#e4be99] transition-colors">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal/" className="hover:text-[#e4be99] transition-colors">
                  Aviso Legal y Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#e2d5c3]/80">
          <p>
            Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-bold text-[#e4be99] underline decoration-[#e4be99]/50 underline-offset-4 hover:text-white"
            >
              {LEGAL_OWNER.name}
            </Link>
            .
          </p>
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN} · {LEGAL_OWNER.address} ·{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline hover:text-white">
              {LEGAL_OWNER.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
