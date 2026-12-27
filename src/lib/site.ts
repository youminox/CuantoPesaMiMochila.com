export const SITE_DOMAIN = "CuantoPesaMiMochila.com";
export const SITE_NAME = "Cuánto Pesa Mi Mochila";
export const SITE_URL = "https://cuantopesamimochila.com";
export const SITE_TAGLINE =
  "Calculadora de Peso Base, Equipamiento Ultraligero de Senderismo y Comparativas en Amazon";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE_ISO = "2026-12-26";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  domain: SITE_DOMAIN,
  url: SITE_URL,
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  accent: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "mochilas-senderismo-trekking",
    name: "Mochilas de Senderismo, Trekking y Ultraligeras",
    shortName: "Mochilas Trekking",
    icon: "🎒",
    badge: "Osprey · Deuter · Naturehike · The North Face · 20L–65L",
    accent: "#C66B38",
    description:
      "Análisis de peso real en gramos, sistemas de suspensión transpirables (AirScape, Aircomfort, Anti-Gravity) y comparativas de mochilas para rutas de 1 día, Camino de Santiago y gran travesía.",
    seoTitle: "Mochilas de Senderismo, Trekking y Ultraligeras en Amazon",
    seoDescription:
      "Compara Osprey Talon, Atmos AG, Exos, Deuter Futura, Speed Lite, Naturehike Rock 60L y The North Face Terra por peso real, ergonomía y capacidad.",
  },
  {
    id: "sacos-dormir-descanso",
    name: "Sacos de Dormir Ultraligeros y Esterillas Aislantes",
    shortName: "Sacos y Esterillas",
    icon: "🛌",
    badge: "Plumón 800 cuin · ISO 23537 · Valor R ASTM · Therm-a-Rest",
    accent: "#356244",
    description:
      "Guías técnicas de sistemas de descanso por rango térmico y peso: sacos de plumón y sintéticos Naturehike, Sea to Summit y Ferrino, junto a esterillas Therm-a-Rest y colchonetas hinchables.",
    seoTitle: "Sacos de Dormir Ultraligeros y Esterillas Aislantes de Trekking",
    seoDescription:
      "Analizamos Naturehike CW280 y CW400, Sea to Summit Spark y Ether Light XT, Therm-a-Rest NeoAir XLite NXT y Z Lite Sol por peso, compresión y Valor R.",
  },
  {
    id: "tiendas-refugios-ultraligeros",
    name: "Tiendas de Campaña Ultraligeras, Tarps y Vivac",
    shortName: "Tiendas y Refugio",
    icon: "⛺",
    badge: "Naturehike Cloud Up · Mongar · MSR Hubba · Ferrino · Silnylon",
    accent: "#7E5233",
    description:
      "Comparativas de refugios ligeros de 1 y 2 plazas, tiendas con bastones, fundas de vivac transpirables, toldos tarp y piquetas de titanio evaluados por peso empaquetado y resistencia al viento.",
    seoTitle: "Tiendas de Campaña Ultraligeras, Tarps y Fundas de Vivac",
    seoDescription:
      "Descubre el peso real y comportamiento ante lluvia y viento de Naturehike Cloud Up 2, Mongar 2, Vik 1, MSR Hubba Hubba NX, Ferrino Lightent y tarps ultraligeros.",
  },
  {
    id: "bastones-iluminacion-orientacion",
    name: "Bastones de Trekking, Frontales y Energía Ligera",
    shortName: "Bastones y Luz",
    icon: "🥾",
    badge: "Black Diamond · Leki · Petzl · Nitecore NU25 · Powerbanks",
    accent: "#A65A30",
    description:
      "Bastones plegables de carbono y aluminio para descargar hasta un 25% de impacto en rodillas, linternas frontales recargables USB-C ultraligeras y baterías externas de fibra de carbono.",
    seoTitle: "Bastones de Trekking, Linternas Frontales y Energía Ultraligera",
    seoDescription:
      "Compara Black Diamond Distance Carbon Z, Leki Makalu FX, Trekology Trek-Z, Petzl Actik Core, Nitecore NU25 UL y NB10000 por gramos, lúmenes y fiabilidad.",
  },
  {
    id: "hidratacion-filtros-botellas",
    name: "Filtros de Agua, Botellas y Hidratación de Montaña",
    shortName: "Agua y Filtros",
    icon: "💧",
    badge: "Sawyer Squeeze · Katadyn BeFree · LifeStraw · Nalgene · HydraPak",
    accent: "#2C6B74",
    description:
      "Cómo ahorrar hasta 2 kilos de agua cargada usando filtros potabilizadores de membrana hueca de 50 g, botellas plegables TPU, cantimploras Tritan y bolsas de hidratación compatibles con mochila.",
    seoTitle: "Filtros Potabilizadores de Agua y Botellas Ligeras de Senderismo",
    seoDescription:
      "Analizamos Sawyer Squeeze, Katadyn BeFree, LifeStraw Peak, Grayl UltraPress, Nalgene Tritan, HydraPak Seeker y CamelBak Crux por caudal, peso y filtrado.",
  },
  {
    id: "cocina-hornillos-utensilios",
    name: "Hornillos Portátiles, Titanio y Cocina Ultraligera",
    shortName: "Cocina y Titanio",
    icon: "🔥",
    badge: "BRS-3000T 25g · MSR PocketRocket · Jetboil · Soto · Toaks",
    accent: "#B8552E",
    description:
      "Sistemas compactos de cocina de montaña: hornillos de gas desde 25 gramos, ollas y tazas de titanio puro, cubiertos de mango largo y cálculo exacto de consumo de cartuchos por día.",
    seoTitle: "Hornillos de Gas Ultraligeros, Ollas de Titanio y Cocina Trekking",
    seoDescription:
      "Compara BRS-3000T, MSR PocketRocket 2 y Deluxe, Jetboil Flash y Stash, Soto WindMaster y ollas Toaks Titanium 750ml por peso real y eficiencia ante el viento.",
  },
  {
    id: "organizacion-accesorios-ultraligeros",
    name: "Bolsas Estancas, Básculas, Ponchos y Accesorios UL",
    shortName: "Organización UL",
    icon: "⚖️",
    badge: "Sea to Summit Dry Bag · Básculas · Ponchos · Microfibra · Botiquín",
    accent: "#5A6B4C",
    description:
      "Organización impermeable por módulos, cubos de compresión, básculas digitales para auditar cada gramo, ponchos cubremochila, toallas ultraligeras, botiquines y crampones ligeros.",
    seoTitle: "Bolsas Estancas, Básculas Digitales y Accesorios Ultraligeros",
    seoDescription:
      "Guías y comparativas de Sea to Summit Ultra-Sil, Osprey Dry Sack, ponchos impermeables 3 en 1, básculas de equipaje, botiquines ligeros y calcetines de merino.",
  },
  {
    id: "calculadora-peso-planificacion",
    name: "Regla del 10%, Peso Base y Listas por Ruta y Clima",
    shortName: "Peso y Rutas",
    icon: "🗺️",
    badge: "Camino de Santiago · Pirineos · Patagonia · Peso Base < 5 kg",
    accent: "#3E4F3D",
    description:
      "Guías prácticas de planificación gramo a gramo para el Camino de Santiago, Pirineos, Picos de Europa, Torres del Paine, Salkantay y salidas de 1 a 7 días aplicando la regla biomecánica del 10%.",
    seoTitle: "Cuánto Debe Pesar tu Mochila: Regla del 10%, Peso Base y Listas",
    seoDescription:
      "Calcula el peso ideal de tu mochila según tu peso corporal, estación y travesía con listas verificadas gramo a gramo y técnicas para bajar de 12 kg a 5 kg.",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
