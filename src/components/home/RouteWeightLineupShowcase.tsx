import Link from "next/link";

const LINEUP = [
  {
    id: "dia",
    scriptLabel: "Excursión 1 Día",
    badge: "20–28 Litros · < 3.5 kg Total",
    title: "Senderismo y Fast Hiking",
    desc: "Mochilas ventiladas Osprey Talon 22, Deuter Speed Lite y Salomon Trailblazer, hidratación ágil y bastones plegables.",
    href: "/categoria/mochilas-senderismo-trekking/",
    bg: "bg-[#ecd394]",
    scale: "lg:scale-95",
    code: "20–28L",
  },
  {
    id: "camino",
    scriptLabel: "El equilibrio rey",
    badge: "32–40 Litros · 5.5–7.0 kg Base",
    title: "Camino de Santiago y Refugios",
    desc: "La configuración exacta para etapas de 25 km sin tienda: Deuter Futura 32, Osprey Stratos 36, saco ultraligero y botiquín mínimo.",
    href: "/categoria/calculadora-peso-planificacion/",
    bg: "bg-[#e4be99]",
    scale: "lg:scale-105 lg:-translate-y-3",
    code: "35–40L",
  },
  {
    id: "autonomo",
    scriptLabel: "Autonomía Total UL",
    badge: "48–65 Litros · < 9.5 kg Base",
    title: "Trekking con Tienda y Cocina",
    desc: "Travesías de 3 a 7 días en Pirineos, Picos o Patagonia con Naturehike Cloud Up 2, Therm-a-Rest XLite, BRS-3000T y filtro Sawyer.",
    href: "/categoria/tiendas-refugios-ultraligeros/",
    bg: "bg-[#cfe0c9]",
    scale: "lg:scale-95",
    code: "50–65L",
  },
];

export default function RouteWeightLineupShowcase() {
  return (
    <section
      id="perfiles-ruta"
      className="relative overflow-hidden bg-[#faf5ee] py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-12 hidden h-16 w-16 items-center justify-center rounded-full bg-[#e4be99]/50 font-mono text-xs font-black text-[#1e271f]/45 blur-[1px] lg:flex"
      >
        4.5kg
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-20 hidden h-20 w-20 items-center justify-center rounded-full bg-[#cfe0c9]/65 font-mono text-xs font-black text-[#1e271f]/45 blur-[1px] lg:flex"
      >
        R 4.5
      </div>

      <div className="wrap relative z-10">
        <div className="mx-auto max-w-3xl text-center reveal">
          <h2 className="font-display text-4xl font-black leading-[1.02] tracking-[-0.03em] text-[#1e271f] sm:text-6xl">
            El peso ideal, ajustado al tipo de aventura.
            <span className="mt-1 block text-[#c66b38]">
              ¿Qué travesía estás preparando?
            </span>
          </h2>
        </div>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-8">
          {LINEUP.map((item, idx) => (
            <div key={item.id} className="flex flex-col items-center">
              <div className="mb-3 flex flex-col items-center">
                <span className="font-script-note text-2xl font-bold text-[#1e271f]">
                  {item.scriptLabel}
                </span>
                <svg
                  width="36"
                  height="26"
                  viewBox="0 0 36 26"
                  fill="none"
                  className="text-[#1e271f]"
                  aria-hidden="true"
                >
                  <path
                    d={
                      idx === 0
                        ? "M6 2C12 10 18 16 24 22M24 22L16 21M24 22L23 14"
                        : idx === 2
                          ? "M30 2C24 10 18 16 12 22M12 22L20 21M12 22L13 14"
                          : "M18 2V22M18 22L12 16M18 22L24 16"
                    }
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <Link
                href={item.href}
                className={`cpmm-card group flex h-full w-full flex-col justify-between rounded-[2.25rem] ${item.bg} p-7 text-left shadow-md ${item.scale}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/85 px-3 py-1 font-mono text-[11px] font-black text-[#1e271f]">
                      {item.code}
                    </span>
                    <span className="text-[11px] font-extrabold text-[#1e271f]/75">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-black tracking-tight text-[#1e271f] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-[#2d382e]">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-7 inline-flex items-center gap-2 font-display text-xs font-extrabold uppercase tracking-wider text-[#1e271f]">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1e271f] text-[#faf5ee] transition-transform group-hover:translate-x-1">
                    →
                  </span>
                  <span>Explorar comparativas</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
