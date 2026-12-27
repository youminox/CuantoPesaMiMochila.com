export type TripDuration = "1-dia" | "fin-de-semana" | "travesia";
export type TripClimate = "verano" | "3-estaciones" | "frio";
export type RouteType = "albergues" | "autonomo" | "fast-hiking";

export type GearCategoryKey =
  | "big-three"
  | "cocina-agua"
  | "ropa"
  | "bastones-luz"
  | "higiene-botiquin"
  | "consumibles";

export interface GearCategoryMeta {
  key: GearCategoryKey;
  label: string;
  icon: string;
  color: string;
  isConsumable?: boolean;
}

export const GEAR_CATEGORIES: GearCategoryMeta[] = [
  { key: "big-three", label: "Los 3 Grandes (Mochila, Sueño, Refugio)", icon: "🎒", color: "#1e271f" },
  { key: "cocina-agua", label: "Hidratación y Cocina", icon: "🔥", color: "#c66b38" },
  { key: "ropa", label: "Ropa en Mochila (Capas)", icon: "🧥", color: "#356244" },
  { key: "bastones-luz", label: "Bastones, Luz y Electrónica", icon: "🔦", color: "#8c5a32" },
  { key: "higiene-botiquin", label: "Higiene, Botiquín y Organización", icon: "🩹", color: "#5c7457" },
  { key: "consumibles", label: "Consumibles (Agua y Comida)", icon: "💧", color: "#2c6b74", isConsumable: true },
];

export interface PackItem {
  id: string;
  name: string;
  category: GearCategoryKey;
  grams: number;
  qty: number;
  enabled: boolean;
  upgradeSlot?: string;
}

export interface LighterAlternative {
  slot: string;
  categoryLabel: string;
  productName: string;
  weightGrams: number;
  idealClimates: TripClimate[];
  idealRoutes: RouteType[];
  reason: string;
  relatedSlug: string;
  queryES: string;
  queryUS: string;
}

export const LIGHTER_ALTERNATIVES: LighterAlternative[] = [
  {
    slot: "pack-day",
    categoryLabel: "Mochila 1 día / Fast Hiking",
    productName: "Osprey Talon 22 / Deuter Speed Lite 25",
    weightGrams: 730,
    idealClimates: ["verano", "3-estaciones", "frio"],
    idealRoutes: ["fast-hiking", "albergues"],
    reason: "Baja casi 450 g frente a una mochila urbana o de día convencional sin perder bastidor ni ajuste lumbar.",
    relatedSlug: "osprey-talon-22-analisis-peso-opiniones",
    queryES: "Osprey Talon 22 mochila senderismo",
    queryUS: "Osprey Talon 22 hiking backpack",
  },
  {
    slot: "pack-camino",
    categoryLabel: "Mochila 32–40L Camino / Refugios",
    productName: "Deuter Futura 32 / Osprey Exos 48",
    weightGrams: 1260,
    idealClimates: ["verano", "3-estaciones", "frio"],
    idealRoutes: ["albergues", "fast-hiking"],
    reason: "Transfiere el 80% del peso a las caderas con ventilación real y un peso base muy contenido.",
    relatedSlug: "deuter-futura-32-analisis-aircomfort-peso",
    queryES: "Deuter Futura 32 mochila trekking",
    queryUS: "Deuter Futura 32 hiking backpack",
  },
  {
    slot: "pack-trek",
    categoryLabel: "Mochila 50–65L Autonomía",
    productName: "Naturehike Rock 60L+5L (1.160 g) / Osprey Exos 48",
    weightGrams: 1160,
    idealClimates: ["verano", "3-estaciones", "frio"],
    idealRoutes: ["autonomo"],
    reason: "Reduce entre 800 g y 1.2 kg respecto a mochilas clásicas de expedición manteniendo varilla de aluminio.",
    relatedSlug: "naturehike-rock-60l-analisis-mochila-ultraligera",
    queryES: "Naturehike Rock 60L mochila ultraligera",
    queryUS: "Naturehike Rock 60L ultralight backpack",
  },
  {
    slot: "sleeping-bag",
    categoryLabel: "Saco de dormir ultraligero",
    productName: "Naturehike CW280 Plumón 800 cuin (570 g)",
    weightGrams: 570,
    idealClimates: ["verano", "3-estaciones"],
    idealRoutes: ["albergues", "autonomo", "fast-hiking"],
    reason: "Sustituir un saco sintético de 1.400 g por plumón 800 cuin ahorra más de 800 g y la mitad de volumen.",
    relatedSlug: "naturehike-cw280-saco-dormir-plumon-analisis",
    queryES: "Naturehike CW280 saco dormir plumon ultraligero",
    queryUS: "Naturehike CW280 ultralight down sleeping bag",
  },
  {
    slot: "sleeping-bag-cold",
    categoryLabel: "Saco de plumón 3-4 estaciones",
    productName: "Naturehike CW400 / Sea to Summit Spark",
    weightGrams: 790,
    idealClimates: ["frio", "3-estaciones"],
    idealRoutes: ["autonomo", "albergues"],
    reason: "Aislamiento térmico real cerca de 0°C por debajo de 800 g frente a 1.600–1.900 g de sacos sintéticos.",
    relatedSlug: "mejores-sacos-dormir-ultraligeros-plumon-sinteticos",
    queryES: "Naturehike CW400 saco dormir plumon",
    queryUS: "Naturehike CW400 down sleeping bag",
  },
  {
    slot: "sleeping-pad",
    categoryLabel: "Esterilla aislante Valor R alto",
    productName: "Therm-a-Rest NeoAir XLite NXT (370 g · R 4.5)",
    weightGrams: 370,
    idealClimates: ["verano", "3-estaciones", "frio"],
    idealRoutes: ["autonomo"],
    reason: "Valor R 4.5 apto para tres estaciones y nieve ligera ocupando como una botella de 1L y pesando 370 g.",
    relatedSlug: "therm-a-rest-neoair-xlite-nxt-analisis-valor-r",
    queryES: "Therm-a-Rest NeoAir XLite NXT esterilla",
    queryUS: "Therm-a-Rest NeoAir XLite NXT sleeping pad",
  },
  {
    slot: "tent",
    categoryLabel: "Tienda de campaña ultraligera",
    productName: "Naturehike Cloud Up 2 20D (1.420 g)",
    weightGrams: 1420,
    idealClimates: ["verano", "3-estaciones", "frio"],
    idealRoutes: ["autonomo"],
    reason: "Corta más de 1.1 kg respecto a una tienda estándar de 2.5 kg con impermeabilidad 4000 mm y doble techo.",
    relatedSlug: "naturehike-cloud-up-2-analisis-peso-lluvia",
    queryES: "Naturehike Cloud Up 2 20D tienda ultraligera",
    queryUS: "Naturehike Cloud Up 2 20D ultralight tent",
  },
  {
    slot: "poles",
    categoryLabel: "Bastones de trekking ultraligeros",
    productName: "Black Diamond Distance Carbon Z (280 g el par)",
    weightGrams: 280,
    idealClimates: ["verano", "3-estaciones", "frio"],
    idealRoutes: ["albergues", "autonomo", "fast-hiking"],
    reason: "Alivia hasta un 25% la carga en rodillas pesando la mitad que unos bastones telescópicos de aluminio.",
    relatedSlug: "black-diamond-distance-carbon-z-analisis-peso",
    queryES: "Black Diamond Distance Carbon Z bastones trekking",
    queryUS: "Black Diamond Distance Carbon Z trekking poles",
  },
  {
    slot: "stove",
    categoryLabel: "Hornillo + Olla de titanio",
    productName: "BRS-3000T (25 g) + Olla Toaks Titanio 750ml (103 g)",
    weightGrams: 128,
    idealClimates: ["verano", "3-estaciones", "frio"],
    idealRoutes: ["autonomo"],
    reason: "El combo completo de cocina más ligero de Amazon: ahorra más de 350 g frente a hornillo y cazo clásicos.",
    relatedSlug: "mejores-hornillos-gas-ultraligeros-montana",
    queryES: "BRS 3000T hornillo titanio Toaks 750ml",
    queryUS: "BRS 3000T ultralight stove Toaks 750ml titanium pot",
  },
  {
    slot: "water-filter",
    categoryLabel: "Filtro potabilizador en ruta",
    productName: "Sawyer Squeeze (85 g) / Katadyn BeFree (63 g)",
    weightGrams: 85,
    idealClimates: ["verano", "3-estaciones", "frio"],
    idealRoutes: ["autonomo", "fast-hiking", "albergues"],
    reason: "Permite potabilizar en arroyos y fuentes, evitando cargar 1.5–2 kg extra de agua muerta en la espalda.",
    relatedSlug: "sawyer-squeeze-analisis-filtrado-peso-caudal",
    queryES: "Sawyer Squeeze filtro agua senderismo",
    queryUS: "Sawyer Squeeze water filtration system",
  },
  {
    slot: "headlamp",
    categoryLabel: "Linterna frontal USB-C",
    productName: "Nitecore NU25 UL (45 g) / Petzl Actik Core",
    weightGrams: 45,
    idealClimates: ["verano", "3-estaciones", "frio"],
    idealRoutes: ["albergues", "autonomo", "fast-hiking"],
    reason: "400 lúmenes y luz roja para refugios o albergues en solo 45 g recargables por USB-C.",
    relatedSlug: "mejores-linternas-frontales-ultraligeras-montana",
    queryES: "Nitecore NU25 UL linterna frontal ultraligera",
    queryUS: "Nitecore NU25 UL ultralight headlamp",
  },
  {
    slot: "dry-bags",
    categoryLabel: "Bolsas estancas + Organización",
    productName: "Sea to Summit Ultra-Sil Dry Bag + Báscula Digital",
    weightGrams: 65,
    idealClimates: ["verano", "3-estaciones", "frio"],
    idealRoutes: ["albergues", "autonomo", "fast-hiking"],
    reason: "Impermeabiliza ropa y saco con tejido Cordura 30D de apenas 35-65 g sin necesidad de fundas pesadas.",
    relatedSlug: "mejores-bolsas-estancas-basculas-equipaje-mochileros",
    queryES: "Sea to Summit Ultra-Sil Dry Bag bolsa estanca",
    queryUS: "Sea to Summit Ultra-Sil Dry Bag",
  },
];

export function buildPresetItems(
  duration: TripDuration,
  climate: TripClimate,
  routeType: RouteType
): PackItem[] {
  const isAutonomous = routeType === "autonomo";
  const isOneDay = duration === "1-dia";
  const isCold = climate === "frio";
  const isSummer = climate === "verano";

  const items: PackItem[] = [
    // Los 3 Grandes
    {
      id: "mochila",
      name: isOneDay
        ? "Mochila de senderismo 22–28L (estándar)"
        : isAutonomous
          ? "Mochila de trekking 55–65L (estándar)"
          : "Mochila Camino / refugios 35–40L (estándar)",
      category: "big-three",
      grams: isOneDay ? 1180 : isAutonomous ? 2150 : 1680,
      qty: 1,
      enabled: true,
      upgradeSlot: isOneDay ? "pack-day" : isAutonomous ? "pack-trek" : "pack-camino",
    },
    {
      id: "saco",
      name: isCold
        ? "Saco de dormir invierno/alta montaña"
        : isSummer && !isAutonomous
          ? "Saco ligero / saco-sábana albergues"
          : "Saco de dormir 3 estaciones sintético",
      category: "big-three",
      grams: isCold ? 1650 : isSummer && !isAutonomous ? 750 : 1380,
      qty: 1,
      enabled: !isOneDay,
      upgradeSlot: isCold ? "sleeping-bag-cold" : "sleeping-bag",
    },
    {
      id: "esterilla",
      name: isCold ? "Esterilla aislante invierno (Valor R alto)" : "Esterilla hinchable / espuma estándar",
      category: "big-three",
      grams: isCold ? 780 : 690,
      qty: 1,
      enabled: isAutonomous,
      upgradeSlot: "sleeping-pad",
    },
    {
      id: "tienda",
      name: "Tienda de campaña 2 plazas convencional",
      category: "big-three",
      grams: 2550,
      qty: 1,
      enabled: isAutonomous,
      upgradeSlot: "tent",
    },

    // Hidratación y Cocina
    {
      id: "botellas",
      name: "Botella rígida 1L + bolsa hidratación",
      category: "cocina-agua",
      grams: 240,
      qty: 1,
      enabled: true,
    },
    {
      id: "filtro",
      name: "Filtro potabilizador portátil (ahorra cargar agua extra)",
      category: "cocina-agua",
      grams: 180,
      qty: 1,
      enabled: isAutonomous || routeType === "fast-hiking",
      upgradeSlot: "water-filter",
    },
    {
      id: "cocina",
      name: "Hornillo de gas estándar + cazo aluminio + cubierto",
      category: "cocina-agua",
      grams: 490,
      qty: 1,
      enabled: isAutonomous,
      upgradeSlot: "stove",
    },
    {
      id: "cartucho-gas",
      name: "Cartucho de gas 230 g (peso total con envase)",
      category: "cocina-agua",
      grams: 380,
      qty: 1,
      enabled: isAutonomous,
    },

    // Ropa en Mochila
    {
      id: "impermeable",
      name: "Chaqueta impermeable / poncho cubremochila",
      category: "ropa",
      grams: isCold ? 480 : 340,
      qty: 1,
      enabled: true,
    },
    {
      id: "abrigo",
      name: isCold ? "Plumífero térmico + forro polar" : "Capa térmica ligera / polar",
      category: "ropa",
      grams: isCold ? 760 : isSummer ? 240 : 420,
      qty: 1,
      enabled: true,
    },
    {
      id: "mudas",
      name: isOneDay
        ? "Camiseta técnica seca + calcetines de repuesto"
        : "Mudas técnicas (camisetas, calcetines merino, interior)",
      category: "ropa",
      grams: isOneDay ? 220 : duration === "travesia" ? 890 : 540,
      qty: 1,
      enabled: true,
    },
    {
      id: "calzado-descanso",
      name: "Sandalias / calzado ligero de descanso",
      category: "ropa",
      grams: 380,
      qty: 1,
      enabled: !isOneDay,
    },

    // Bastones, Luz y Electrónica
    {
      id: "bastones",
      name: "Par de bastones de trekking aluminio telescópicos",
      category: "bastones-luz",
      grams: 540,
      qty: 1,
      enabled: true,
      upgradeSlot: "poles",
    },
    {
      id: "frontal",
      name: "Linterna frontal con pilas AAA",
      category: "bastones-luz",
      grams: 115,
      qty: 1,
      enabled: true,
      upgradeSlot: "headlamp",
    },
    {
      id: "powerbank",
      name: "Batería externa 10.000 mAh + cable y cargador",
      category: "bastones-luz",
      grams: 265,
      qty: 1,
      enabled: true,
    },

    // Higiene, Botiquín y Organización
    {
      id: "neceser-toalla",
      name: "Neceser minimalista + toalla de microfibra",
      category: "higiene-botiquin",
      grams: isOneDay ? 90 : 320,
      qty: 1,
      enabled: true,
    },
    {
      id: "botiquin",
      name: "Botiquín montaña (ampollas, manta térmica, analgésicos)",
      category: "higiene-botiquin",
      grams: 185,
      qty: 1,
      enabled: true,
    },
    {
      id: "bolsas-estancas",
      name: "Bolsas estancas / organizadores impermeables",
      category: "higiene-botiquin",
      grams: 165,
      qty: 1,
      enabled: true,
      upgradeSlot: "dry-bags",
    },

    // Consumibles
    {
      id: "agua",
      name: "Agua transportada (1 L = 1.000 g)",
      category: "consumibles",
      grams: isSummer ? 2000 : 1500,
      qty: 1,
      enabled: true,
    },
    {
      id: "comida",
      name: isOneDay
        ? "Comida y snacks energéticos (1 día)"
        : isAutonomous
          ? duration === "travesia"
            ? "Comida liofilizada y frutos secos (3–4 días)"
            : "Comida de travesía (2 días)"
          : "Snacks y almuerzo de etapa (repostando en pueblos)",
      category: "consumibles",
      grams: isOneDay ? 550 : isAutonomous ? (duration === "travesia" ? 2100 : 1200) : 650,
      qty: 1,
      enabled: true,
    },
  ];

  return items;
}
