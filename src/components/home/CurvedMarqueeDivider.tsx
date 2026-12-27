const TICKER_ITEMS = [
  "REGLA DEL 10% PESO CORPORAL",
  "OSPREY TALON 22 & ATMOS AG 65",
  "PESO BASE ULTRALIGHT < 4.5 KG",
  "NATUREHIKE CLOUD UP 2 & CW280",
  "DEUTER FUTURA 32 AIRCOMFORT",
  "HORNILLO BRS-3000T (25 G)",
  "FILTRO SAWYER SQUEEZE (85 G)",
  "BLACK DIAMOND DISTANCE CARBON Z",
  "THERM-A-REST NEOAIR XLITE R4.5",
  "CAMINO DE SANTIAGO 35–40 LITROS",
];

export default function CurvedMarqueeDivider() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="relative overflow-hidden bg-[#faf5ee]">
      <div className="h-8 bg-[#e4be99]" aria-hidden="true" />

      <div className="relative -mt-6">
        <div
          className="relative -mx-8 -rotate-1 bg-[#1e271f] py-4 shadow-md sm:py-5"
          style={{ borderRadius: "100% 100% 0 0 / 28px 28px 0 0" }}
        >
          <div className="juno-marquee-track flex items-center gap-8 whitespace-nowrap font-display text-sm font-black uppercase tracking-wider text-[#faf5ee] sm:text-base">
            {repeated.map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span className="text-[#e4be99]">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap pt-5 text-center">
        <p className="font-script-note text-2xl font-bold text-[#1e271f] sm:text-3xl">
          por qué quitar 2 kilos cambia por completo tu travesía
        </p>
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          className="mx-auto mt-1 text-[#1e271f]"
          aria-hidden="true"
        >
          <path
            d="M16 4C14 12 18 19 16 27M16 27L10 21M16 27L22 21"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
