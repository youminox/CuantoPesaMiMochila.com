#!/usr/bin/env node
/**
 * Generates data/seo-plan.json (300 unique anti-cannibalization articles:
 * 160 transactional [14 top-ranking, 76 single-product, 34 product-type, 16 brand, 20 vs-comparison]
 * + 140 informational | 20 requiresImage Day-1 | 60 Day-1 indexed (20%) + 240 vault (80%, 2/day over 120 days)).
 */
import fs from "node:fs";
import path from "node:path";

const LAUNCH = "2026-12-26";

function addDays(isoDate, days) {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// Each tuple: [cluster, subtype, slug, primaryKeyword, title, metaDescription, brandsModels, requiresImage, visualBrief, day1Flag]
const TX_RAW = [
  // =========================================================================
  // 14 TOP-RANKING PILLARS (all Day-1, 10 with images)
  // =========================================================================
  [
    "mochilas-senderismo-trekking",
    "top-ranking",
    "mejores-mochilas-trekking-senderismo-calidad-precio",
    "mejores mochilas de trekking y senderismo",
    "Mejores Mochilas de Trekking y Senderismo Calidad-Precio",
    "Comparamos por peso real, ergonomía y transpiración las mejores mochilas de trekking y senderismo en Amazon: Osprey, Deuter, Naturehike y The North Face.",
    ["Osprey Talon 22", "Deuter Futura 32", "Osprey Atmos AG 65", "Naturehike Rock 60L+5L", "The North Face Terra 55"],
    true,
    "Three distinct ultralight hiking backpacks in olive green, terracotta rust, and deep slate resting upright against a weathered granite boulder on a sunlit alpine mountain ridge",
    true,
  ],
  [
    "sacos-dormir-descanso",
    "top-ranking",
    "mejores-sacos-dormir-ultraligeros-plumon-sinteticos",
    "mejores sacos de dormir ultraligeros",
    "Mejores Sacos de Dormir Ultraligeros de Plumón y Sintéticos",
    "Ranking verificado de los mejores sacos de dormir ultraligeros en Amazon por gramos, temperatura ISO 23537 y volumen comprimido: Naturehike, Sea to Summit y Ferrino.",
    ["Naturehike CW280", "Naturehike CW400", "Sea to Summit Spark", "Ferrino Lightec 800 Duvet", "AEGISMAX Nano"],
    true,
    "An ultralight lofty goose down mummy sleeping bag partially unrolled next to its tiny compression sack on a rustic pine cabin floor overlooking misty mountains",
    true,
  ],
  [
    "sacos-dormir-descanso",
    "top-ranking",
    "mejores-esterillas-aislantes-hinchables-trekking",
    "mejores esterillas aislantes trekking",
    "Mejores Esterillas Aislantes Hinchables y Plegables (Valor R)",
    "Comparativa técnica de esterillas ultraligeras de montaña según Valor R ASTM, peso real y confort: Therm-a-Rest NeoAir XLite NXT, Z Lite Sol, Sea to Summit y Naturehike.",
    ["Therm-a-Rest NeoAir XLite NXT", "Sea to Summit Ether Light XT", "Therm-a-Rest Z Lite Sol", "Naturehike Esterilla R5.8", "Sea to Summit Ultralight Insulated"],
    true,
    "An inflated ultralight insulated sleeping pad and a folded accordion foam sleeping mat arranged side by side on an alpine wooden shelter deck at dawn",
    true,
  ],
  [
    "tiendas-refugios-ultraligeros",
    "top-ranking",
    "mejores-tiendas-campana-ultraligeras-trekking",
    "mejores tiendas de campana ultraligeras",
    "Mejores Tiendas de Campaña Ultraligeras de 1 y 2 Plazas",
    "Analizamos peso mínimo, resistencia al viento y columna de agua de las mejores tiendas ultraligeras en Amazon: Naturehike Cloud Up 2, Mongar 2, MSR Hubba Hubba y Ferrino.",
    ["Naturehike Cloud Up 2", "Naturehike Mongar 2", "MSR Hubba Hubba NX", "Ferrino Lightent 2 Pro", "Naturehike Vik 1"],
    true,
    "A sleek ultralight ripstop trekking tent pitched cleanly on a flat high-altitude grassy meadow with soft golden sunrise illuminating distant mountain peaks",
    true,
  ],
  [
    "bastones-iluminacion-orientacion",
    "top-ranking",
    "mejores-bastones-trekking-plegables-carbono-aluminio",
    "mejores bastones de trekking plegables",
    "Mejores Bastones de Trekking Plegables de Carbono y Aluminio",
    "Guía de compra de los mejores bastones de senderismo ligeros en Amazon: Black Diamond Distance Carbon Z, Leki Makalu FX, Trekology Trek-Z y TrailBuddy.",
    ["Black Diamond Distance Carbon Z", "Leki Makalu FX Carbon", "Black Diamond Trail Ergo Cork", "Trekology Trek-Z", "TrailBuddy Aluminio 7075"],
    true,
    "A pair of sleek carbon-fiber Z-fold trekking poles with natural cork handles leaning cleanly on a lichen-covered rock beside a winding forest mountain footpath",
    true,
  ],
  [
    "bastones-iluminacion-orientacion",
    "top-ranking",
    "mejores-linternas-frontales-ultraligeras-montana",
    "mejores linternas frontales senderismo",
    "Mejores Linternas Frontales Ultraligeras Recargables Montaña",
    "Comparamos peso en gramos, lúmenes reales, luz roja y autonomía USB-C de las mejores linternas frontales para trekking: Petzl Actik Core, Nitecore NU25 UL y Black Diamond.",
    ["Petzl Actik Core", "Nitecore NU25 UL", "Black Diamond Spot 400-R", "Petzl Swift RL", "Petzl Bindi"],
    true,
    "Two compact rechargeable outdoor headlamps with slim elastic straps resting on a weathered pine shelter table beside a folded topographic trail map at dusk",
    true,
  ],
  [
    "hidratacion-filtros-botellas",
    "top-ranking",
    "mejores-filtros-agua-portatiles-senderismo",
    "mejores filtros de agua senderismo",
    "Mejores Filtros Potabilizadores de Agua para Senderismo",
    "Ahorra hasta 2 kg en tu mochila con los mejores filtros portátiles de montaña en Amazon: Sawyer Squeeze, Katadyn BeFree, LifeStraw Peak y Grayl UltraPress.",
    ["Sawyer Squeeze", "Katadyn BeFree 1.0L", "LifeStraw Peak Squeeze", "Grayl UltraPress", "Sawyer Micro Squeeze"],
    true,
    "A compact hollow-fiber squeeze water filter attached to a soft collapsible water flask resting on smooth river stones beside a crystal-clear alpine mountain stream",
    true,
  ],
  [
    "cocina-hornillos-utensilios",
    "top-ranking",
    "mejores-hornillos-gas-ultraligeros-montana",
    "mejores hornillos de gas ultraligeros",
    "Mejores Hornillos de Gas Ultraligeros y Cocina de Trekking",
    "Comparativa real de peso, tiempo de ebullición y resistencia al viento: BRS-3000T de 25 g, MSR PocketRocket Deluxe, Soto WindMaster y Jetboil Flash en Amazon.",
    ["BRS-3000T", "MSR PocketRocket 2", "MSR PocketRocket Deluxe", "Soto WindMaster", "Jetboil Flash"],
    true,
    "A miniature titanium pocket backpacking stove mounted on a small fuel canister heating a brushed titanium mug on a flat granite slab outdoors in crisp morning light",
    true,
  ],
  [
    "organizacion-accesorios-ultraligeros",
    "top-ranking",
    "mejores-bolsas-estancas-basculas-equipaje-mochileros",
    "mejores bolsas estancas ultraligeras mochila",
    "Mejores Bolsas Estancas Ultraligeras y Básculas de Equipaje",
    "Protege tu ropa del agua sin añadir lastre y controla cada gramo con las mejores bolsas estancas Sea to Summit, Osprey y básculas digitales en Amazon.",
    ["Sea to Summit Ultra-Sil Dry Bag", "Osprey Ultralight Dry Sack", "Sea to Summit eVac Compression", "Báscula Digital Equipaje 50kg", "Báscula Precisión 1g"],
    true,
    "Colorful translucent ripstop ultralight waterproof dry bags neatly organized alongside a compact digital hanging luggage scale on a pale timber preparation bench",
    true,
  ],
  [
    "hidratacion-filtros-botellas",
    "top-ranking",
    "mejores-botellas-bolsas-hidratacion-senderismo",
    "mejores botellas senderismo ligeras",
    "Mejores Botellas Ligeras y Bolsas de Hidratación Trekking",
    "Analizamos peso en vacío, sabor libre de BPA y resistencia de Nalgene Tritan, HydraPak Seeker, CamelBak Crux y botellas plegables TPU en Amazon.",
    ["Nalgene Wide Mouth Tritan 1L", "HydraPak Seeker 2L", "CamelBak Crux 2L", "HydraPak Stow 500ml", "CNOC Vecto 2L"],
    false,
    null,
    true,
  ],
  [
    "cocina-hornillos-utensilios",
    "top-ranking",
    "mejores-ollas-tazas-titanio-ultraligeras-camping",
    "mejores ollas titanio ultraligeras camping",
    "Mejores Ollas, Tazas y Menaje de Titanio Ultraligero",
    "Guía comparativa de ollas y vasos de titanio para cocina de montaña por gramos y compatibilidad con cartuchos de gas: Toaks, Keith Titanium y Lixada.",
    ["Toaks Titanium 750ml", "Toaks Titanium 550ml Light", "Keith Titanium Ti3209", "Sea to Summit X-Pot", "Toaks Spork Mango Largo"],
    false,
    null,
    true,
  ],
  [
    "bastones-iluminacion-orientacion",
    "top-ranking",
    "mejores-baterias-externas-powerbank-ultraligeras-trekking",
    "mejores powerbank ultraligeras senderismo",
    "Mejores Baterías Externas Ultraligeras para Trekking",
    "Relación mAh por gramo real en montaña: comparamos Nitecore NB10000 de carbono, Anker PowerCore Slim y cargadores GaN ultraligeros en Amazon.",
    ["Nitecore NB10000 Gen2 Carbon", "Anker Nano Power Bank 10000", "Nitecore NB20000", "Anker 313 PowerCore 10K"],
    false,
    null,
    true,
  ],
  [
    "organizacion-accesorios-ultraligeros",
    "top-ranking",
    "mejores-ponchos-toallas-botiquines-ultraligeros-senderismo",
    "mejores accesorios ultraligeros senderismo",
    "Mejores Ponchos, Toallas Microfibra y Botiquines Ligeros",
    "Los accesorios de menos de 200 g que más seguridad y confort aportan en ruta: Sea to Summit Ultra-Sil Nano Poncho, Pocket Towel y botiquines Lifesystems.",
    ["Sea to Summit Ultra-Sil Nano Poncho", "Naturehike Poncho 3 en 1", "Sea to Summit Pocket Towel", "Lifesystems Light & Dry Micro"],
    false,
    null,
    true,
  ],
  [
    "calculadora-peso-planificacion",
    "top-ranking",
    "mejores-basculas-digitales-pesar-mochila-equipo-montana",
    "mejores basculas digitales pesar mochila",
    "Mejores Básculas Digitales para Pesar Mochila y Equipo",
    "Cómo auditar tu mochila en casa con precisión al gramo: comparativa de las mejores básculas de equipaje de mano y precisión 1 g disponibles en Amazon.",
    ["Etekcity Báscula Equipaje 50kg", "Beurer LS 06 Maletas", "Báscula Cocina Precisión 1g", "Tarrington House Digital 50kg"],
    false,
    null,
    true,
  ],

  // =========================================================================
  // 10 SINGLE-PRODUCT / PRODUCT-TYPE WITH IMAGES (completing exact 20/20 images, all Day-1)
  // =========================================================================
  [
    "mochilas-senderismo-trekking",
    "product-type",
    "mejores-mochilas-camino-de-santiago-35-40-litros",
    "mejores mochilas camino de santiago",
    "Mejores Mochilas para el Camino de Santiago (35 a 40 Litros)",
    "Selección definitiva de mochilas ligeras y ventiladas de 35 a 40L para el Camino de Santiago sin superar el 10% de tu peso: Osprey, Deuter y Ferrino.",
    ["Osprey Stratos 36", "Deuter Futura 32", "Deuter Futura Pro 36", "Osprey Exos 38", "Ferrino Finisterre 38"],
    true,
    "A compact 38-liter ergonomic trekking backpack resting on an old mossy stone kilometer marker along a sunlit rural Spanish pilgrimage footpath framed by oak trees",
    true,
  ],
  [
    "mochilas-senderismo-trekking",
    "single-product",
    "osprey-talon-22-analisis-peso-opiniones",
    "osprey talon 22 analisis",
    "Osprey Talon 22: Análisis de Peso, Espalda AirScape y Uso",
    "Reseña técnica de la Osprey Talon 22 (900 g): analizamos su respaldo AirScape, reparto de carga en rutas de 1 día, pros, contras y rivales en Amazon.",
    ["Osprey Talon 22", "Deuter Speed Lite 25", "Osprey Hikelite 26", "Salomon Trailblazer 20"],
    true,
    "A streamlined 22-liter alpine daypack in deep forest tone perched upright on a rocky mountain trail outcrop with dramatic sunlit peaks softly blurred behind",
    true,
  ],
  [
    "mochilas-senderismo-trekking",
    "single-product",
    "osprey-atmos-ag-65-analisis-anti-gravity",
    "osprey atmos ag 65 analisis",
    "Osprey Atmos AG 65: Análisis Anti-Gravity y Gran Travesía",
    "¿Compensa sus 2.09 kg en vacío la suspensión Anti-Gravity? Analizamos la Osprey Atmos AG 65 en travesías de varios días frente a Deuter Aircontact y Exos.",
    ["Osprey Atmos AG 65", "Deuter Aircontact Core 60+10", "Osprey Exos 58", "Gregory Baltoro 65"],
    true,
    "A loaded 65-liter technical expedition trekking backpack with breathable suspended mesh harness standing beside a high alpine pass cairn under clear mountain skies",
    true,
  ],
  [
    "mochilas-senderismo-trekking",
    "single-product",
    "deuter-futura-32-analisis-aircomfort-peso",
    "deuter futura 32 analisis",
    "Deuter Futura 32: Análisis Aircomfort, Peso y Opiniones",
    "Evaluamos la Deuter Futura 32 (1.440 g): ventilación dorsal de malla tensada Aircomfort, comodidad lumbar en el Camino de Santiago y alternativas en Amazon.",
    ["Deuter Futura 32", "Osprey Stratos 36", "Deuter Futura Pro 36", "Osprey Hikelite 32"],
    true,
    "A 32-liter ventilated hiking backpack showing its curved tensioned mesh back panel resting on a pine log beside a shaded mountain stream trail",
    true,
  ],
  [
    "mochilas-senderismo-trekking",
    "single-product",
    "naturehike-rock-60l-analisis-mochila-ultraligera",
    "naturehike rock 60l analisis",
    "Naturehike Rock 60L+5L: Análisis de la Ultraligera Económica",
    "Con solo 1.160 g y tejido Dyneema/Nylon, analizamos si la Naturehike Rock 60L+5L aguanta travesías autónomas reales frente a Osprey Exos y Deuter.",
    ["Naturehike Rock 60L+5L", "Osprey Exos 58", "The North Face Terra 55", "Deuter Aircontact Lite"],
    true,
    "A minimalist ultralight roll-top 60-liter ripstop trekking pack in matte charcoal and olive resting on flat alpine scree rocks during golden hour light",
    true,
  ],
  [
    "mochilas-senderismo-trekking",
    "single-product",
    "the-north-face-terra-55-analisis-peso-capacidad",
    "the north face terra 55 analisis",
    "The North Face Terra 55: Análisis de Peso, Ajuste y Rutas",
    "Analizamos la The North Face Terra 55: peso real, sistema Optifit regulable, acceso completo con cremallera en J y comparativa con Osprey Rook y Kestrel.",
    ["The North Face Terra 55", "Osprey Rook 65", "Osprey Kestrel 48", "Deuter Aircontact Core 50+10"],
    true,
    "A rugged 55-liter alpine trekking backpack in earthy rust and slate leaning against a rustic cedar mountain refuge wall under crisp natural morning daylight",
    true,
  ],
  [
    "sacos-dormir-descanso",
    "single-product",
    "naturehike-cw280-saco-dormir-plumon-analisis",
    "naturehike cw280 analisis",
    "Naturehike CW280 Plumón (570 g): Análisis Térmico y Peso",
    "Desgranamos el saco ultraligero Naturehike CW280 de plumón 800 FP: peso real en báscula, rango real de temperatura confortable y comparativa en Amazon.",
    ["Naturehike CW280", "AEGISMAX Nano", "Naturehike CW400", "Sea to Summit Spark"],
    true,
    "An ultra-compact goose down sleeping bag in deep forest green laid neatly beside its palm-sized compression pouch inside an open lightweight trekking tent at sunrise",
    true,
  ],
  [
    "sacos-dormir-descanso",
    "single-product",
    "therm-a-rest-neoair-xlite-nxt-analisis-valor-r",
    "therm-a-rest neoair xlite nxt analisis",
    "Therm-a-Rest NeoAir XLite NXT: Análisis de Peso y Valor R 4.5",
    "Con 370 g y Valor R 4.5, analizamos la colchoneta reina del trekking ultraligero: ruido reducido, aislamiento en frío y duelo frente a Sea to Summit.",
    ["Therm-a-Rest NeoAir XLite NXT", "Sea to Summit Ether Light XT", "Therm-a-Rest NeoAir XTherm NXT", "Naturehike Esterilla R5.8"],
    true,
    "A warm yellow-ochre ultralight horizontal-baffle inflatable sleeping pad positioned neatly on a wooden bivouac shelter platform overlooking mountain pines",
    true,
  ],
  [
    "tiendas-refugios-ultraligeros",
    "single-product",
    "naturehike-cloud-up-2-analisis-peso-lluvia",
    "naturehike cloud up 2 analisis",
    "Naturehike Cloud Up 2 (20D): Análisis de Peso, Lluvia y Viento",
    "Analizamos la tienda ultraligera más vendida en Amazon: diferencia entre 20D y 210T, peso real con piquetas (1.7 kg), condensación y rivales directos.",
    ["Naturehike Cloud Up 2", "Naturehike Mongar 2", "Ferrino Lightent 2 Pro", "MSR Hubba Hubba NX"],
    true,
    "A compact gray-sand freestanding ultralight nylon 2-person dome tent pitched securely on an open rocky mountain terrace with warm morning sun hitting the flysheet",
    true,
  ],
  [
    "bastones-iluminacion-orientacion",
    "single-product",
    "black-diamond-distance-carbon-z-analisis-peso",
    "black diamond distance carbon z analisis",
    "Black Diamond Distance Carbon Z: Análisis Ultraligero (280 g)",
    "Probamos a fondo los bastones plegables de carbono más buscados: peso por par, rigidez en bajadas técnicas, durabilidad de la fibra y rivales en Amazon.",
    ["Black Diamond Distance Carbon Z", "Black Diamond Distance Z", "Leki Makalu FX Carbon", "Trekology Trek-Z"],
    true,
    "Ultra-slim folded three-section carbon trekking poles resting neatly across a weathered alpine granite step beside lightweight trail running footwear in soft daylight",
    true,
  ],
  [
    "hidratacion-filtros-botellas",
    "single-product",
    "sawyer-squeeze-analisis-filtrado-peso-caudal",
    "sawyer squeeze analisis",
    "Sawyer Squeeze: Análisis de Filtrado, Peso Real y Caudal",
    "Por qué el Sawyer Squeeze (85 g) es el estándar mundial del senderismo ultraligero: filtrado 0.1 micras, truco con bolsa CNOC Vecto y comparativa BeFree.",
    ["Sawyer Squeeze", "Katadyn BeFree 1.0L", "Sawyer Micro Squeeze", "LifeStraw Peak Squeeze"],
    true,
    "A compact cylindrical portable water filtration cartridge paired with a translucent soft collapsible water pouch resting on mossy riverside granite beside clear mountain runoff",
    true,
  ],

  // =========================================================================
  // REMAINING 66 SINGLE-PRODUCT REVIEWS (0 images, total single-product = 76)
  // =========================================================================
  // Cluster 1: Mochilas (17 more single-product)
  ["mochilas-senderismo-trekking", "single-product", "osprey-tempest-20-analisis-mujer-peso", "osprey tempest 20 analisis", "Osprey Tempest 20: Análisis Anatómico Mujer, Peso y Uso", "Revisión completa de la Osprey Tempest 20 (870 g): ajuste específico femenino, respaldo AirScape y comparativa con Deuter Speed Lite 23 SL.", ["Osprey Tempest 20", "Osprey Talon 22", "Deuter Speed Lite 21"], false, null, false],
  ["mochilas-senderismo-trekking", "single-product", "osprey-hikelite-26-analisis-malla-airspeed", "osprey hikelite 26 analisis", "Osprey Hikelite 26: Análisis Espalda Malla AirSpeed y Peso", "Evaluamos la Osprey Hikelite 26 (740 g): ventilación máxima para senderismo de verano, funda impermeable incluida y comparación con Talon 22.", ["Osprey Hikelite 26", "Osprey Talon 22", "Deuter AC Lite 24"], false, null, false],
  ["mochilas-senderismo-trekking", "single-product", "osprey-stratos-36-analisis-camino-santiago", "osprey stratos 36 analisis", "Osprey Stratos 36: Análisis de Peso y Espalda Ventilada", "Analizamos la Osprey Stratos 36 (1.49 kg) para rutas de 2-4 días y Camino de Santiago: malla AirSpeed, acceso inferior y comparativa con Deuter Futura.", ["Osprey Stratos 36", "Deuter Futura Pro 36", "Osprey Exos 38"], false, null, false],
  ["mochilas-senderismo-trekking", "single-product", "osprey-exos-48-analisis-ultraligera-bastidor", "osprey exos 48 analisis", "Osprey Exos 48: Análisis de la Ultraligera con Bastidor", "Con solo 1.26 kg y suspensión AirSpeed, analizamos por qué la Osprey Exos 48 domina el trekking ligero de varios días frente a Naturehike Rock.", ["Osprey Exos 48", "Naturehike Rock 60L+5L", "Osprey Kestrel 48"], false, null, true],
  ["mochilas-senderismo-trekking", "single-product", "osprey-kestrel-48-analisis-trekking-todoterreno", "osprey kestrel 48 analisis", "Osprey Kestrel 48: Análisis de Robustez, Peso y Carga", "Analizamos la Osprey Kestrel 48 (1.63 kg): tejido nylon de alta tenacidad, portabastones Stow-on-the-Go y cuándo compensa frente a Exos 48.", ["Osprey Kestrel 48", "Osprey Exos 48", "The North Face Terra 55"], false, null, false],
  ["mochilas-senderismo-trekking", "single-product", "osprey-rook-65-analisis-calidad-precio", "osprey rook 65 analisis", "Osprey Rook 65: Análisis de Peso y Capacidad Calidad-Precio", "Revisión técnica de la Osprey Rook 65 (1.60 kg): la gran mochila de entrada a Osprey para travesías autónomas comparada con Atmos AG 65.", ["Osprey Rook 65", "Osprey Atmos AG 65", "The North Face Terra 55"], false, null, false],
  ["mochilas-senderismo-trekking", "single-product", "osprey-farpoint-40-analisis-viaje-cabina", "osprey farpoint 40 analisis", "Osprey Farpoint 40: Análisis de Peso y Medidas en Cabina", "Analizamos la Osprey Farpoint 40 (1.58 kg): arnés escamoteable, medidas de equipaje de mano en aerolíneas y comparativa con Fairview 40 y TNF.", ["Osprey Farpoint 40", "Osprey Fairview 40", "The North Face Base Camp Voyager"], false, null, false],
  ["mochilas-senderismo-trekking", "single-product", "deuter-speed-lite-25-analisis-peso-ergonomia", "deuter speed lite 25 analisis", "Deuter Speed Lite 25: Análisis de Peso (710 g) y Ajuste", "Analizamos la Deuter Speed Lite 25 con correas tipo chaleco, bolsillos frontales y 710 g reales para rutas rápidas de día entero.", ["Deuter Speed Lite 25", "Osprey Talon 22", "The North Face Trail Lite 24"], false, null, false],
  ["mochilas-senderismo-trekking", "single-product", "deuter-ac-lite-24-analisis-senderismo-verano", "deuter ac lite 24 analisis", "Deuter AC Lite 24: Análisis de Malla Aircomfort y Peso", "Revisión detallada de la Deuter AC Lite 24 (960 g): ligereza, apertura frontal limpia y ventilación dorsal para excursiones calurosas.", ["Deuter AC Lite 24", "Osprey Hikelite 26", "Deuter Futura 32"], false, null, false],
  ["mochilas-senderismo-trekking", "single-product", "deuter-futura-pro-36-analisis-refugios", "deuter futura pro 36 analisis", "Deuter Futura Pro 36: Análisis de Aletas VariFlex y Peso", "Analizamos la Deuter Futura Pro 36 (1.58 kg): por qué sus aletas lumbares móviles la hacen favorita para el Camino de Santiago y refugios.", ["Deuter Futura Pro 36", "Osprey Stratos 36", "Deuter Futura 32"], false, null, false],
  ["mochilas-senderismo-trekking", "single-product", "deuter-aircontact-core-50-10-analisis-carga", "deuter aircontact core 50+10 analisis", "Deuter Aircontact Core 50+10: Análisis para Gran Carga", "Probamos la capacidad real y transferencia lumbar de la Deuter Aircontact Core 50+10 (2.16 kg) en travesías largas frente a Osprey Atmos AG 65.", ["Deuter Aircontact Core 50+10", "Osprey Atmos AG 65", "The North Face Terra 55"], false, null, false],
  ["mochilas-senderismo-trekking", "single-product", "naturehike-mochila-plegable-18l-ultraligera-analisis", "naturehike mochila plegable 18l analisis", "Naturehike Plegable 18L (120 g): Análisis de Mochila Bolsillo", "Con solo 120 g e impermeable en nylon siliconado, analizamos la Naturehike plegable 18L para cimas de ataque y turismo ligero frente a Sea to Summit.", ["Naturehike Plegable 18L", "Sea to Summit Ultra-Sil Day Pack 20L", "Osprey Ultralight Stuff Pack"], false, null, false],
  ["mochilas-senderismo-trekking", "single-product", "the-north-face-trail-lite-24-analisis-peso", "the north face trail lite 24 analisis", "The North Face Trail Lite 24: Análisis Ligero y Polivalente", "Analizamos la The North Face Trail Lite 24 (930 g): arnés transpirable estilo trail, bolsillos elásticos rápidos y duelo con Osprey Talon 22.", ["The North Face Trail Lite 24", "Osprey Talon 22", "Deuter Speed Lite 25"], false, null, false],
  ["mochilas-senderismo-trekking", "single-product", "the-north-face-borealis-classic-analisis-hibrida", "the north face borealis classic analisis", "The North Face Borealis Classic 29L: ¿Sirve para Senderismo?", "Analizamos el peso (1.16 kg), suspensión FlexVent y límites reales de la icónica Borealis Classic en excursiones fáciles y viajes cortos.", ["The North Face Borealis Classic", "Osprey Daylite Plus", "The North Face Trail Lite 24"], false, null, false],
  ["mochilas-senderismo-trekking", "single-product", "gregory-zulu-30-analisis-suspension-freefloat", "gregory zulu 30 analisis", "Gregory Zulu 30: Análisis Suspensión FreeFloat y Peso", "Revisión técnica de la Gregory Zulu 30 (1.36 kg): cinturón dinámico que acompaña la cadera, cremallera en U y comparativa con Deuter Futura 32.", ["Gregory Zulu 30", "Deuter Futura 32", "Osprey Stratos 36"], false, null, false],
  ["mochilas-senderismo-trekking", "single-product", "gregory-baltoro-65-analisis-expedicion", "gregory baltoro 65 analisis", "Gregory Baltoro 65: Análisis para Cargas de Más de 15 kg", "Analizamos cuándo merece la pena el peso en vacío de la Gregory Baltoro 65 (2.23 kg) en expediciones autónomas largas frente a Osprey Atmos AG 65.", ["Gregory Baltoro 65", "Osprey Atmos AG 65", "Deuter Aircontact Core 50+10"], false, null, false],
  ["mochilas-senderismo-trekking", "single-product", "salomon-trailblazer-20-analisis-peso-414g", "salomon trailblazer 20 analisis", "Salomon Trailblazer 20 (414 g): Análisis de Senderismo Rápido", "Una de las mochilas de 20L más ligeras y vendidas en Amazon: analizamos su ajuste al trote, hidratación y comparativa con Deuter Speed Lite 25.", ["Salomon Trailblazer 20", "Deuter Speed Lite 25", "Osprey Talon 22"], false, null, false],
  ["mochilas-senderismo-trekking", "single-product", "ferrino-finisterre-38-analisis-camino-montana", "ferrino finisterre 38 analisis", "Ferrino Finisterre 38: Análisis Clásico de Montaña y Camino", "Analizamos la renovada Ferrino Finisterre 38 (1.38 kg): respaldo Dry Net System, múltiples bolsillos y comparativa frente a Osprey Stratos 36.", ["Ferrino Finisterre 38", "Osprey Stratos 36", "Deuter Futura Pro 36"], false, null, false],
  ["mochilas-senderismo-trekking", "single-product", "sea-to-summit-ultra-sil-day-pack-20l-analisis", "sea to summit ultra sil day pack 20l", "Sea to Summit Ultra-Sil Day Pack 20L (72 g): Análisis", "Cabe en un llavero y pesa 72 gramos en Cordura siliconada: analizamos usos reales, resistencia y límites de carga de esta mochila plegable.", ["Sea to Summit Ultra-Sil Day Pack 20L", "Naturehike Plegable 18L", "Osprey Ultralight Stuff Pack"], false, null, false],

  // Cluster 2: Sacos y Esterillas (11 more single-product)
  ["sacos-dormir-descanso", "single-product", "naturehike-cw400-saco-plumon-analisis-peso", "naturehike cw400 analisis", "Naturehike CW400 Plumón (790 g): Análisis 3 Estaciones", "Evaluamos el Naturehike CW400 (400 g de plumón 800 FP, 790 g totales): temperatura confort real cercana a 0–5°C y duelo con CW280 y Ferrino.", ["Naturehike CW400", "Naturehike CW280", "Ferrino Lightec 800 Duvet"], false, null, true],
  ["sacos-dormir-descanso", "single-product", "aegismax-nano-saco-dormir-ultraligero-analisis", "aegismax nano analisis", "AEGISMAX Nano Ultraligero (440 g): Análisis de Plumón", "Uno de los sacos momia de plumón más ligeros y compactos en Amazon: analizamos sus 440 g, rango de verano y tallaje frente a Naturehike CW280.", ["AEGISMAX Nano", "Naturehike CW280", "Sea to Summit Spark"], false, null, false],
  ["sacos-dormir-descanso", "single-product", "sea-to-summit-spark-ultralight-analisis-plumon", "sea to summit spark analisis", "Sea to Summit Spark Ultralight: Análisis 850+ FP Ultra-Dry", "Analizamos la gama Spark de Sea to Summit: plumón hidrófugo 850+ cuin, tejido 10D ultraligero y si compensa su precio frente a Naturehike CW400.", ["Sea to Summit Spark", "Naturehike CW400", "Ferrino Lightec 800 Duvet"], false, null, false],
  ["sacos-dormir-descanso", "single-product", "ferrino-lightec-800-duvet-analisis-saco-plumon", "ferrino lightec 800 duvet analisis", "Ferrino Lightec 800 Duvet (760 g): Análisis Térmico Real", "Revisión del saco italiano Ferrino Lightec 800 Duvet con certificación ISO 23537, costuras desplazadas y excelente compresión para 3 estaciones.", ["Ferrino Lightec 800 Duvet", "Naturehike CW400", "Sea to Summit Spark"], false, null, false],
  ["sacos-dormir-descanso", "single-product", "deuter-orbit-saco-sintetico-analisis-peso", "deuter orbit saco dormir analisis", "Deuter Orbit 0° / -5°: Análisis de Saco Sintético Robusto", "Cuándo conviene elegir fibra sintética reciclada como el Deuter Orbit frente al plumón en climas muy húmedos y cuál es su penalización en gramos.", ["Deuter Orbit 0°", "Naturehike CW400", "Ferrino Lightec SM 850"], false, null, false],
  ["sacos-dormir-descanso", "single-product", "sea-to-summit-reactor-liner-termico-analisis", "sea to summit reactor liner analisis", "Sea to Summit Reactor Liner: ¿Suma Grados de Verdad?", "Analizamos el saco sábana térmico Thermolite Reactor (248 g): ganancia térmica realista, higiene en albergues y comparativa con sábana de seda.", ["Sea to Summit Reactor Liner", "Sea to Summit Silk Liner", "Naturehike Saco Sábana"], false, null, false],
  ["sacos-dormir-descanso", "single-product", "therm-a-rest-neoair-xtherm-nxt-analisis-invierno", "therm-a-rest neoair xtherm nxt analisis", "Therm-a-Rest NeoAir XTherm NXT (R 7.3): Análisis Invierno", "Con Valor R 7.3 y solo 440 g, analizamos la colchoneta de alpinismo e invierno con mejor relación calor-peso del mercado frente a XLite NXT.", ["Therm-a-Rest NeoAir XTherm NXT", "Therm-a-Rest NeoAir XLite NXT", "Naturehike Esterilla R5.8"], false, null, false],
  ["sacos-dormir-descanso", "single-product", "therm-a-rest-z-lite-sol-analisis-espuma-plegable", "therm-a-rest z lite sol analisis", "Therm-a-Rest Z Lite Sol (410 g): Análisis Indestructible", "La esterilla de espuma en acordeón más usada en grandes senderos: Valor R 2.0 aluminizado, cero pinchazos y comparativa con Naturehike IXPE.", ["Therm-a-Rest Z Lite Sol", "Naturehike Esterilla IXPE", "Therm-a-Rest NeoAir XLite NXT"], false, null, false],
  ["sacos-dormir-descanso", "single-product", "sea-to-summit-ether-light-xt-insulated-analisis", "sea to summit ether light xt analisis", "Sea to Summit Ether Light XT Insulated (10 cm): Análisis", "Para quienes duermen de lado: analizamos sus 10 cm de grosor, celdas Air Sprung, Valor R 3.2 y sus 490 g frente a la Therm-a-Rest XLite NXT.", ["Sea to Summit Ether Light XT", "Therm-a-Rest NeoAir XLite NXT", "Sea to Summit Ultralight Insulated"], false, null, false],
  ["sacos-dormir-descanso", "single-product", "naturehike-esterilla-hinchable-r5-8-analisis", "naturehike esterilla r5.8 analisis", "Naturehike Esterilla Hinchable R5.8: Análisis Calidad-Precio", "Aislamiento de 4 estaciones certificado ASTM R 5.8 en ~500 g a mitad de precio: analizamos durabilidad, bolsa de inflado y duelo con Therm-a-Rest.", ["Naturehike Esterilla R5.8", "Therm-a-Rest NeoAir XLite NXT", "Sea to Summit Ether Light XT"], false, null, false],
  ["sacos-dormir-descanso", "single-product", "sea-to-summit-aeros-ultralight-almohada-analisis", "sea to summit aeros ultralight pillow analisis", "Sea to Summit Aeros Ultralight Pillow (60 g): Análisis", "Pesa 60 gramos y transforma el descanso en tienda: analizamos la almohada hinchable Aeros Ultralight frente a Trekology Aluft 2.0 en Amazon.", ["Sea to Summit Aeros Ultralight Pillow", "Trekology Aluft 2.0", "Naturehike Almohada TPU"], false, null, false],

  // Cluster 3: Tiendas y Refugio (6 more single-product)
  ["tiendas-refugios-ultraligeros", "single-product", "naturehike-mongar-2-analisis-doble-puerta-peso", "naturehike mongar 2 analisis", "Naturehike Mongar 2 (20D): Análisis de Doble Puerta y Peso", "Inspirada en la geometría Hubba Hubba: analizamos la Mongar 2 (1.8 kg mín.), sus dos vestíbulos amplios y su duelo directo contra la Cloud Up 2.", ["Naturehike Mongar 2", "Naturehike Cloud Up 2", "MSR Hubba Hubba NX"], false, null, true],
  ["tiendas-refugios-ultraligeros", "single-product", "naturehike-vik-1-analisis-monocapa-ultraligera", "naturehike vik 1 analisis", "Naturehike Vik 1 (1.06 kg): Análisis Monocapa Ultraligera", "Con poco más de 1 kilo autoportante, analizamos el control de condensación, viento y montaje ultrarrápido de la Naturehike Vik 1 en Amazon.", ["Naturehike Vik 1", "Naturehike Cloud Up 1", "Ferrino Lightent 1 Pro"], false, null, false],
  ["tiendas-refugios-ultraligeros", "single-product", "msr-hubba-hubba-nx-2-analisis-referencia-trekking", "msr hubba hubba nx analisis", "MSR Hubba Hubba NX 2: Análisis de la Reina del Trekking", "Analizamos peso (1.54 kg mín.), varillas Easton Syclone, habitabilidad y longevidad de la MSR Hubba Hubba NX frente a Naturehike Mongar 2.", ["MSR Hubba Hubba NX", "Naturehike Mongar 2", "MSR Elixir 2"], false, null, false],
  ["tiendas-refugios-ultraligeros", "single-product", "msr-elixir-2-analisis-durabilidad-vs-peso", "msr elixir 2 analisis", "MSR Elixir 2: Análisis de Resistencia frente al Peso (2.24 kg)", "Cuándo compensa cargar 500 g más por el suelo 70D y la resistencia estructural de la MSR Elixir 2 frente a modelos ultraligeros 15D/20D.", ["MSR Elixir 2", "MSR Hubba Hubba NX", "Naturehike Mongar 2"], false, null, false],
  ["tiendas-refugios-ultraligeros", "single-product", "ferrino-lightent-2-pro-analisis-tunel-viento", "ferrino lightent 2 pro analisis", "Ferrino Lightent 2 Pro: Análisis Túnel Ligero y Viento", "Evaluamos la Ferrino Lightent 2 Pro (1.85 kg): montaje con doble techo exterior primero bajo lluvia, perfil aerodinámico y comparativa Cloud Up 2.", ["Ferrino Lightent 2 Pro", "Naturehike Cloud Up 2", "MSR Hubba Hubba NX"], false, null, false],
  ["tiendas-refugios-ultraligeros", "single-product", "sol-escape-bivvy-analisis-funda-vivac-transpirable", "sol escape bivvy analisis", "SOL Escape Bivvy (241 g): Análisis Funda Vivac Transpirable", "Analizamos la funda de vivac y emergencia SOL Escape Bivvy: retención del 70% de calor corporal, transpiración real y uso como refuerzo de saco.", ["SOL Escape Bivvy", "SOL Escape Lite Bivvy", "Ferrino Rider Pro Bivvy"], false, null, false],

  // Cluster 4: Bastones, Frontales y Energía (10 more single-product)
  ["bastones-iluminacion-orientacion", "single-product", "black-diamond-trail-ergo-cork-analisis-corcho", "black diamond trail ergo cork analisis", "Black Diamond Trail Ergo Cork: Análisis Empuñadura Corcho", "Bastones telescópicos indestructibles con cierres FlickLock y empuñadura de corcho natural: peso (512 g), ergonomía y comparativa con Leki.", ["Black Diamond Trail Ergo Cork", "Leki Legacy Lite", "TrailBuddy Aluminio 7075"], false, null, false],
  ["bastones-iluminacion-orientacion", "single-product", "leki-makalu-fx-carbon-analisis-plegables", "leki makalu fx carbon analisis", "Leki Makalu FX Carbon: Análisis Aergon Air y SpeedLock", "Analizamos la gama alta plegable de Leki (508 g el par): empuñadura Aergon Air, ajuste regulable y comparativa directa con Black Diamond Carbon Z.", ["Leki Makalu FX Carbon", "Black Diamond Distance Carbon Z", "Leki Legacy Lite"], false, null, false],
  ["bastones-iluminacion-orientacion", "single-product", "leki-legacy-lite-analisis-telescopicos-ligeros", "leki legacy lite analisis", "Leki Legacy Lite (500 g): Análisis Telescópicos Aluminio", "Evaluamos los Leki Legacy Lite con sistema SpeedLock Plus y empuñadura Evocon para senderistas que buscan fiabilidad alemana sin disparar el presupuesto.", ["Leki Legacy Lite", "Black Diamond Trail Ergo Cork", "TrailBuddy Aluminio 7075"], false, null, false],
  ["bastones-iluminacion-orientacion", "single-product", "trekology-trek-z-analisis-plegables-economicos", "trekology trek z analisis", "Trekology Trek-Z: Análisis de los Plegables Económicos Rey", "Súper ventas en Amazon por menos de 45 €: analizamos sus 580 g en aluminio 7075, empuñadura EVA y hasta dónde llegan frente a Black Diamond.", ["Trekology Trek-Z", "TrailBuddy Aluminio 7075", "Black Diamond Distance Z"], false, null, true],
  ["bastones-iluminacion-orientacion", "single-product", "petzl-actik-core-analisis-600-lumenes-peso", "petzl actik core analisis", "Petzl Actik Core (88 g · 600 lm): Análisis Híbrido USB", "El frontal más polivalente de montaña: analizamos batería recargable Core + compatibilidad AAA, luz roja y comparativa con Black Diamond Spot 400.", ["Petzl Actik Core", "Black Diamond Spot 400-R", "Petzl Tikka Core"], false, null, true],
  ["bastones-iluminacion-orientacion", "single-product", "petzl-swift-rl-analisis-reactive-lighting", "petzl swift rl analisis", "Petzl Swift RL (100 g · 1100 lm): Análisis Reactive Lighting", "Potencia de 1.100 lúmenes con sensor automático que regula el haz para ahorrar batería en montaña nocturna: análisis real frente a Actik Core.", ["Petzl Swift RL", "Petzl Actik Core", "Black Diamond Storm 500-R"], false, null, false],
  ["bastones-iluminacion-orientacion", "single-product", "petzl-bindi-analisis-frontal-ultraligero-35g", "petzl bindi analisis", "Petzl Bindi (35 g · 200 lm): Análisis Ultraligero Minimalista", "Cabe en la palma y pesa solo 35 gramos: analizamos si el Petzl Bindi basta para albergues, Camino de Santiago y rutas rápidas frente a Nitecore NU25.", ["Petzl Bindi", "Nitecore NU25 UL", "Petzl Tikkina"], false, null, false],
  ["bastones-iluminacion-orientacion", "single-product", "black-diamond-spot-400-r-analisis-ip67", "black diamond spot 400 r analisis", "Black Diamond Spot 400-R: Análisis Impermeable IP67 (73 g)", "Recargable, sumergible IP67 y tecnología PowerTap: analizamos el Spot 400-R en lluvia intensa frente al Petzl Actik Core en Amazon.", ["Black Diamond Spot 400-R", "Petzl Actik Core", "Black Diamond Storm 500-R"], false, null, false],
  ["bastones-iluminacion-orientacion", "single-product", "nitecore-nu25-ul-analisis-45g-usb-c", "nitecore nu25 ul analisis", "Nitecore NU25 UL (45 g · 400 lm): Análisis del Rey Ultralight", "Por qué casi todo thru-hiker lleva la Nitecore NU25 UL con cinta de cordón y USB-C: peso, doble haz spotlight/floodlight y luz roja real.", ["Nitecore NU25 UL", "Petzl Bindi", "Petzl Actik Core"], false, null, false],
  ["bastones-iluminacion-orientacion", "single-product", "nitecore-nb10000-gen2-analisis-powerbank-150g", "nitecore nb10000 analisis", "Nitecore NB10000 Gen2 (150 g): Análisis Powerbank Carbono", "Con chasis de fibra de carbono e IPX5, pesa 150 g para 10.000 mAh: analizamos eficiencia real de carga y si justifica su precio frente a Anker.", ["Nitecore NB10000 Gen2", "Anker Nano Power Bank 10000", "Nitecore NB20000"], false, null, false],

  // Cluster 5: Hidratación y Filtros (6 more single-product)
  ["hidratacion-filtros-botellas", "single-product", "katadyn-befree-1l-analisis-caudal-peso", "katadyn befree 1l analisis", "Katadyn BeFree 1.0L (63 g): Análisis de Caudal y Filtro", "El filtro más rápido de beber en ruta con botella Hydrapak blanda: analizamos sus 63 g, limpieza por agitación y vida útil frente a Sawyer Squeeze.", ["Katadyn BeFree 1.0L", "Sawyer Squeeze", "LifeStraw Peak Squeeze"], false, null, true],
  ["hidratacion-filtros-botellas", "single-product", "lifestraw-peak-series-squeeze-analisis-filtro", "lifestraw peak squeeze analisis", "LifeStraw Peak Series Squeeze: Análisis de Filtro y Peso", "Analizamos la nueva membrana rediseñada de LifeStraw Peak (102 g): mayor resistencia a obstrucciones, botella robusta y comparativa con Sawyer.", ["LifeStraw Peak Squeeze", "Sawyer Squeeze", "Katadyn BeFree 1.0L"], false, null, false],
  ["hidratacion-filtros-botellas", "single-product", "grayl-ultrapress-analisis-purificador-virus", "grayl ultrapress analisis", "Grayl UltraPress (354 g): Análisis Purificador contra Virus", "A diferencia de filtros estándar, el Grayl UltraPress elimina también virus y químicos en 10 segundos: analizamos cuándo compensan sus 354 g.", ["Grayl UltraPress", "Grayl GeoPress", "Sawyer Squeeze"], false, null, false],
  ["hidratacion-filtros-botellas", "single-product", "nalgene-wide-mouth-1l-tritan-analisis-peso", "nalgene wide mouth 1l analisis", "Nalgene Wide Mouth 1L Tritan (177 g): Análisis Indestructible", "Clásico eterno del montañismo: analizamos su resistencia a agua hirviendo, compatibilidad con filtros y peso frente a botellas blandas TPU.", ["Nalgene Wide Mouth 1L", "Nalgene Ultralite HDPE 1L", "HydraPak Stow 1L"], false, null, false],
  ["hidratacion-filtros-botellas", "single-product", "hydrapak-seeker-2l-analisis-bolsa-agua-plegable", "hydrapak seeker 2l analisis", "HydraPak Seeker 2L (76 g): Análisis Bolsa Plegable Agua", "Pesa 76 gramos vacía, soporta congelación y se acopla al filtro Katadyn BeFree: analizamos la HydraPak Seeker para campamento y tramos secos.", ["HydraPak Seeker 2L", "CNOC Vecto 2L", "Katadyn BeFree 1.0L"], false, null, false],
  ["hidratacion-filtros-botellas", "single-product", "camelbak-crux-2l-analisis-bolsa-hidratacion", "camelbak crux 2l analisis", "CamelBak Crux 2L: Análisis de Caudal, Peso y Limpieza", "Evaluamos el depósito de hidratación CamelBak Crux (210 g): válvula Big Bite antifugas, 20% más caudal por sorbo y encaje en mochilas Osprey/Deuter.", ["CamelBak Crux 2L", "Osprey Hydraulics LT 2.5L", "HydraPak Shape-Shift 2L"], false, null, false],

  // Cluster 6: Cocina y Titanio (7 more single-product)
  ["cocina-hornillos-utensilios", "single-product", "hornillo-brs-3000t-titanio-25g-analisis", "brs 3000t analisis", "BRS-3000T (25 g): Análisis del Hornillo Ultraligero de Titanio", "El hornillo más ligero y barato de Amazon pesa 25 gramos: analizamos su potencia real, comportamiento con viento, estabilidad y duelo con MSR.", ["BRS-3000T", "MSR PocketRocket 2", "Soto Amicus"], false, null, true],
  ["cocina-hornillos-utensilios", "single-product", "msr-pocketrocket-2-analisis-hornillo-73g", "msr pocketrocket 2 analisis", "MSR PocketRocket 2 (73 g): Análisis del Clásico Fiable", "Pesa 73 g, hierve 1 litro en 3.5 minutos y aguanta años de travesías: analizamos el MSR PocketRocket 2 frente a su hermano Deluxe y BRS-3000T.", ["MSR PocketRocket 2", "MSR PocketRocket Deluxe", "BRS-3000T"], false, null, false],
  ["cocina-hornillos-utensilios", "single-product", "msr-pocketrocket-deluxe-analisis-regulador-presion", "msr pocketrocket deluxe analisis", "MSR PocketRocket Deluxe (83 g): Análisis en Frío y Viento", "Con regulador de presión y piezoeléctrico integrado por solo 10 g extra: analizamos su superioridad en frío frente al PocketRocket 2 y Soto.", ["MSR PocketRocket Deluxe", "Soto WindMaster", "MSR PocketRocket 2"], false, null, false],
  ["cocina-hornillos-utensilios", "single-product", "soto-windmaster-analisis-viento-hornillo", "soto windmaster analisis", "Soto WindMaster (67 g): Análisis del Mejor Hornillo en Viento", "Cabezal cóncavo cortavientos y soporte 4Flex: analizamos por qué el Soto WindMaster es favorito en alta montaña frente a MSR PocketRocket Deluxe.", ["Soto WindMaster", "MSR PocketRocket Deluxe", "BRS-3000T"], false, null, false],
  ["cocina-hornillos-utensilios", "single-product", "jetboil-flash-analisis-ebullicion-rapida-peso", "jetboil flash analisis", "Jetboil Flash (371 g): Análisis de Velocidad y Consumo Gas", "Hierve 500 ml en 100 segundos ahorrando combustible en travesías largas: analizamos cuándo compensan sus 371 g frente a un kit BRS + Toaks.", ["Jetboil Flash", "Jetboil Stash", "MSR WindBurner"], false, null, false],
  ["cocina-hornillos-utensilios", "single-product", "jetboil-stash-analisis-sistema-cocina-200g", "jetboil stash analisis", "Jetboil Stash (200 g): Análisis del Sistema Integrado Ligero", "El sistema con intercambiador FluxRing más ligero de Jetboil: 200 g completos de hornillo + olla 800 ml analizados frente a Toaks y MSR.", ["Jetboil Stash", "Jetboil Flash", "Toaks Titanium 750ml"], false, null, false],
  ["cocina-hornillos-utensilios", "single-product", "toaks-titanium-750ml-analisis-olla-ultraligera", "toaks titanium 750ml analisis", "Toaks Titanium 750ml (103 g): Análisis de la Olla Ultralight", "Caben dentro un cartucho de gas de 100 g y un BRS-3000T: analizamos grosor, asas plegables, bolsa de malla y comparativa con Toaks 550ml Light.", ["Toaks Titanium 750ml", "Toaks Titanium 550ml Light", "Lixada Olla Titanio 750ml"], false, null, true],

  // Cluster 7: Organización y Accesorios (7 more single-product)
  ["organizacion-accesorios-ultraligeros", "single-product", "sea-to-summit-ultra-sil-dry-bag-analisis-peso", "sea to summit ultra sil dry bag", "Sea to Summit Ultra-Sil Dry Bag: Análisis Estanqueidad y Peso", "De 30 a 50 gramos en Cordura 30D: analizamos qué tamaños (8L, 13L, 20L) elegir para ropa y saco de dormir y su durabilidad en mochila.", ["Sea to Summit Ultra-Sil Dry Bag", "Osprey Ultralight Dry Sack", "Sea to Summit eVac Compression"], false, null, false],
  ["organizacion-accesorios-ultraligeros", "single-product", "sea-to-summit-evac-compression-dry-bag-analisis", "sea to summit evac compression dry bag", "Sea to Summit eVac Compression Dry Bag: Análisis Saco Dormir", "Base transpirable eVent que expulsa aire sin válvulas mientras bloquea el agua: analizamos cómo comprime tu saco de plumón ahorrando litros.", ["Sea to Summit eVac Compression Dry Bag", "Sea to Summit Ultra-Sil Dry Bag", "Osprey StraightJacket"], false, null, false],
  ["organizacion-accesorios-ultraligeros", "single-product", "osprey-ultralight-dry-sack-analisis-organizacion", "osprey ultralight dry sack analisis", "Osprey Ultralight Dry Sack: Análisis Forma Rectangular y Peso", "Su base rectangular aprovecha mejor las esquinas de la mochila que las bolsas cilíndricas: analizamos pesos reales (3L a 35L) frente a Sea to Summit.", ["Osprey Ultralight Dry Sack", "Sea to Summit Ultra-Sil Dry Bag", "Osprey Packing Cubes"], false, null, false],
  ["organizacion-accesorios-ultraligeros", "single-product", "sea-to-summit-pocket-towel-analisis-microfibra", "sea to summit pocket towel analisis", "Sea to Summit Pocket Towel (58 g): Análisis Toalla Ligera", "Absorbe tres veces su peso en agua y seca en minutos en albergues o ríos: analizamos tallas M y L y tacto sedoso frente a toallas convencionales.", ["Sea to Summit Pocket Towel", "Sea to Summit Airlite Towel", "Naturehike Toalla Microfibra"], false, null, false],
  ["organizacion-accesorios-ultraligeros", "single-product", "sea-to-summit-ultra-sil-nano-poncho-analisis", "sea to summit ultra sil nano poncho", "Sea to Summit Ultra-Sil Nano Poncho (145 g): Análisis Lluvia", "Cubre tu cuerpo y la mochila en solo 145 g con nylon 15D: analizamos ventilación en el Camino de Santiago frente a chaqueta membrana + funda.", ["Sea to Summit Ultra-Sil Nano Poncho", "Naturehike Poncho 3 en 1", "Ferrino Todomodo Poncho"], false, null, false],
  ["organizacion-accesorios-ultraligeros", "single-product", "naturehike-poncho-impermeable-3-en-1-analisis", "naturehike poncho 3 en 1 analisis", "Naturehike Poncho 3 en 1 (200 g): Poncho, Tarp y Suelo", "Multifunción económico en Amazon: analizamos su uso como poncho cubremochila, toldo de emergencia y suelo protector para reducir gramos totales.", ["Naturehike Poncho 3 en 1", "Sea to Summit Ultra-Sil Nano Poncho", "3F UL Poncho Siliconado"], false, null, false],
  ["organizacion-accesorios-ultraligeros", "single-product", "lifesystems-light-and-dry-micro-botiquin-analisis", "lifesystems light and dry micro botiquin", "Lifesystems Light & Dry Micro (135 g): Análisis Botiquín UL", "Un botiquín estanco de 135 gramos diseñado para senderismo rápido y travesías: analizamos qué trae de fábrica y qué conviene añadir para ampollas.", ["Lifesystems Light & Dry Micro", "Lifesystems Trek First Aid", "Deuter First Aid Kit Active"], false, null, false],

  // =========================================================================
  // 33 MORE PRODUCT-TYPE GUIDES (total product-type = 34 including Camino 35-40L)
  // =========================================================================
  ["mochilas-senderismo-trekking", "product-type", "mejores-mochilas-senderismo-1-dia-20-25-litros", "mejores mochilas senderismo 20 25 litros", "Mejores Mochilas de Senderismo 1 Día (20 a 25 Litros)", "Comparamos peso, ventilación y bolsillos de acceso rápido en las mejores mochilas de día de 20 a 25L en Amazon: Osprey, Deuter y Salomon.", ["Osprey Talon 22", "Deuter Speed Lite 25", "Salomon Trailblazer 20", "Osprey Hikelite 26"], false, null, false],
  ["mochilas-senderismo-trekking", "product-type", "mejores-mochilas-trekking-50-65-litros-acampada", "mejores mochilas trekking 50 65 litros", "Mejores Mochilas de Trekking 50 a 65 Litros para Acampada", "Guía de mochilas de gran autonomía para cargar tienda, saco y comida con comodidad lumbar: Osprey Atmos AG 65, Naturehike Rock 60L y TNF Terra 55.", ["Osprey Atmos AG 65", "Naturehike Rock 60L+5L", "The North Face Terra 55", "Deuter Aircontact Core 50+10"], false, null, false],
  ["mochilas-senderismo-trekking", "product-type", "mejores-mochilas-trekking-ultraligeras-menos-1-kg", "mejores mochilas trekking ultraligeras menos 1 kg", "Mejores Mochilas de Trekking Ultraligeras de Menos de 1 kg", "Selección verificada de mochilas sub-1 kg en Amazon para bajar tu peso base por debajo de 5 kg sin renunciar a resistencia ripstop.", ["Deuter Speed Lite 25", "Osprey Hikelite 26", "Salomon Trailblazer 30", "Naturehike Rock 40L"], false, null, false],
  ["mochilas-senderismo-trekking", "product-type", "mejores-mochilas-senderismo-mujer-ergonomicas", "mejores mochilas senderismo mujer", "Mejores Mochilas de Senderismo para Mujer Ergonómicas", "Por qué el torso más corto y el cinturón cónico cambian el confort: comparamos Osprey Tempest 20, Aura AG 65, Deuter SL y Gregory Jade.", ["Osprey Tempest 20", "Osprey Aura AG 65", "Deuter Futura 25 SL", "Gregory Jade 28"], false, null, false],
  ["mochilas-senderismo-trekking", "product-type", "mejores-mochilas-trekking-baratas-menos-80-euros", "mejores mochilas trekking baratas calidad precio", "Mejores Mochilas de Trekking Baratas (Menos de 80 €/$)", "Cómo equiparte ligero sin gastar 200 €: analizamos las mochilas económicas mejor valoradas en Amazon con estructura real y peso contenido.", ["Naturehike Rock 40L", "Salomon Trailblazer 20", "Osprey Daylite Plus", "Deuter Speed Lite 21"], false, null, false],
  ["mochilas-senderismo-trekking", "product-type", "mejores-mochilas-plegables-ultraligeras-ataque", "mejores mochilas plegables ultraligeras", "Mejores Mochilas Plegables Ultraligeras de Bolsillo (Ataque)", "Mochilas de 70 a 150 gramos que se guardan en un puño para ataques a cumbre o turismo tras dejar la mochila grande en el albergue.", ["Sea to Summit Ultra-Sil Day Pack 20L", "Naturehike Plegable 18L", "Osprey Ultralight Stuff Pack"], false, null, false],
  ["mochilas-senderismo-trekking", "product-type", "mejores-mochilas-viaje-aventura-cabina-40-litros", "mejores mochilas viaje cabina 40 litros", "Mejores Mochilas de Viaje Aventura 40L para Cabina de Avión", "Viaja semanas sin facturar equipaje: comparamos Osprey Farpoint 40, Fairview 40, The North Face Base Camp Voyager y Deuter Aviant.", ["Osprey Farpoint 40", "Osprey Fairview 40", "The North Face Base Camp Voyager", "Deuter Aviant Access 38"], false, null, false],
  ["mochilas-senderismo-trekking", "product-type", "mejores-cubremochilas-impermeables-lluvia-trekking", "mejores cubremochilas impermeables", "Mejores Cubremochilas Impermeables Ligeros para Lluvia", "Protege tu mochila bajo tormenta sumando apenas 80–120 g: comparamos fundas Osprey Ultralight Raincover, Deuter Rain Cover y Sea to Summit.", ["Osprey Ultralight Raincover", "Deuter Rain Cover II", "Sea to Summit Ultra-Sil Pack Cover"], false, null, false],
  ["sacos-dormir-descanso", "product-type", "mejores-sacos-dormir-plumon-3-estaciones-0-grados", "mejores sacos dormir plumon 0 grados", "Mejores Sacos de Dormir de Plumón 3 Estaciones (0°C a 5°C)", "El equilibrio perfecto para montaña de primavera a otoño por debajo de 900 g: Naturehike CW400, Ferrino Lightec 800 y Sea to Summit Spark.", ["Naturehike CW400", "Ferrino Lightec 800 Duvet", "Sea to Summit Spark", "AEGISMAX Wind Hard"], false, null, false],
  ["sacos-dormir-descanso", "product-type", "mejores-sacos-dormir-verano-ultraligeros-menos-600g", "mejores sacos dormir verano ultraligeros", "Mejores Sacos de Dormir de Verano de Menos de 600 g", "Opciones sub-600 gramos que ocupan como una botella de agua para Camino de Santiago estival y vivac templado en Amazon.", ["AEGISMAX Nano", "Naturehike CW280", "Sea to Summit Spark Sp0", "Naturehike U150 Ultraligero"], false, null, false],
  ["sacos-dormir-descanso", "product-type", "mejores-sacos-sabana-seda-termicos-albergues", "mejores sacos sabana camino de santiago", "Mejores Sacos Sábana de Seda y Térmicos para Albergues", "Ahorra 500 g en verano o suma confort térmico a tu saco: comparamos Sea to Summit Silk Liner, Reactor Thermolite y opciones de algodón/microfibra.", ["Sea to Summit Silk Liner", "Sea to Summit Reactor Liner", "Cocoon MummyLiner Seda", "Naturehike Sábana Ultraligera"], false, null, false],
  ["sacos-dormir-descanso", "product-type", "mejores-esterillas-espuma-plegables-acordeon", "mejores esterillas espuma plegables trekking", "Mejores Esterillas de Espuma Plegables en Acordeón (Sin Pinchazos)", "Indestructibles, instantáneas y bajo 450 g: comparamos Therm-a-Rest Z Lite Sol, Naturehike IXPE aluminizada y Nemo Switchback en Amazon.", ["Therm-a-Rest Z Lite Sol", "Naturehike Esterilla IXPE", "Nemo Switchback"], false, null, false],
  ["sacos-dormir-descanso", "product-type", "mejores-almohadas-hinchables-ultraligeras-camping", "mejores almohadas hinchables ultraligeras", "Mejores Almohadas Hinchables Ultraligeras de 60 a 100 g", "Dormir bien en montaña pesando menos de 100 g: comparativa de Sea to Summit Aeros Ultralight, Trekology Aluft 2.0 y Nemo Fillo Elite.", ["Sea to Summit Aeros Ultralight Pillow", "Trekology Aluft 2.0", "Nemo Fillo Elite"], false, null, false],
  ["tiendas-refugios-ultraligeros", "product-type", "mejores-tiendas-campana-ultraligeras-1-persona", "mejores tiendas campana 1 persona ultraligeras", "Mejores Tiendas de Campaña Ultraligeras de 1 Persona", "Refugios individuales por debajo de 1.3 kg para travesías en solitario: Naturehike Cloud Up 1, Vik 1, Ferrino Lightent 1 Pro y MSR Hubba NX.", ["Naturehike Cloud Up 1", "Naturehike Vik 1", "Ferrino Lightent 1 Pro", "MSR Hubba NX 1"], false, null, false],
  ["tiendas-refugios-ultraligeros", "product-type", "mejores-tiendas-trekking-bastones-ultraligeras", "mejores tiendas trekking sin varillas bastones", "Mejores Tiendas con Bastones de Trekking (Menos de 1 kg)", "Elimina el peso de las varillas montando tu tienda con tus propios bastones: comparamos opciones de 600–950 g disponibles en Amazon.", ["3F UL Gear Lanshan 1 Pro", "3F UL Gear Lanshan 2", "Naturehike Cloud Peak / Tarp Tent"], false, null, false],
  ["tiendas-refugios-ultraligeros", "product-type", "mejores-fundas-vivac-impermeables-transpirables", "mejores fundas vivac ultraligeras", "Mejores Fundas de Vivac Impermeables y Transpirables", "Duerme bajo las estrellas ahorrando 1.2 kg frente a una tienda: analizamos SOL Escape Bivvy, Ferrino Rider Pro y Outdoor Research Helium.", ["SOL Escape Bivvy", "Outdoor Research Helium Bivy", "Ferrino Rider Pro Bivvy"], false, null, false],
  ["tiendas-refugios-ultraligeros", "product-type", "mejores-toldos-tarp-ultraligeros-senderismo", "mejores tarps ultraligeros trekking", "Mejores Toldos Tarp Ultraligeros de Silnylon para Vivac", "Refugio minimalista desde 300 g: comparamos tarps impermeables 3x3 y rectangulares de Naturehike, DD Hammocks SuperLight y Sea to Summit.", ["DD Hammocks SuperLight Tarp", "Naturehike Tarp Ultraligero 20D", "Sea to Summit Escapist Tarp"], false, null, false],
  ["tiendas-refugios-ultraligeros", "product-type", "mejores-piquetas-titanio-aluminio-ultraligeras", "mejores piquetas titanio ultraligeras", "Mejores Piquetas de Titanio y Aluminio 7075 Ultraligeras", "Cambia las piquetas de acero de fábrica por aluminio perfil Y o titanio pastor y ahorra hasta 150 g ganando agarre en terreno blando.", ["MSR Groundhog Mini", "Toaks Piquetas Titanio V", "Naturehike Piquetas Aluminio 7075"], false, null, false],
  ["bastones-iluminacion-orientacion", "product-type", "mejores-bastones-plegables-z-trail-fast-hiking", "mejores bastones plegables z carbono", "Mejores Bastones Plegables en Z para Fast Hiking y Trail", "Despliegue en 3 segundos y menos de 38 cm plegados dentro de la mochila: Black Diamond Distance Carbon Z, Leki Ultratrail y Trekology.", ["Black Diamond Distance Carbon Z", "Leki Makalu FX Carbon", "Black Diamond Distance Z", "Trekology Trek-Z"], false, null, false],
  ["bastones-iluminacion-orientacion", "product-type", "mejores-bastones-senderismo-economicos-menos-40", "mejores bastones senderismo baratos amazon", "Mejores Bastones de Senderismo Económicos (Menos de 40 €/$)", "Modelos en aluminio 7075 con cierres de palanca fiables por menos de 40 €: TrailBuddy, Trekology Trek-Z y Cascade Mountain Tech.", ["TrailBuddy Aluminio 7075", "Trekology Trek-Z", "Cascade Mountain Tech Carbono"], false, null, false],
  ["bastones-iluminacion-orientacion", "product-type", "mejores-linternas-frontales-ultraligeras-menos-50g", "mejores linternas frontales menos 50 gramos", "Mejores Linternas Frontales Ultraligeras de Menos de 50 g", "Frontales de 35 a 49 gramos con recarga USB-C y luz roja que ni notas en el bolsillo superior de la mochila: Nitecore NU25 UL y Petzl Bindi.", ["Nitecore NU25 UL", "Petzl Bindi", "Black Diamond Deploy 325"], false, null, false],
  ["hidratacion-filtros-botellas", "product-type", "mejores-botellas-plegables-soft-flask-senderismo", "mejores botellas plegables senderismo", "Mejores Botellas Plegables Soft-Flask y TPU Ultraligeras", "Baja de 180 g a menos de 45 g por botella y elimina el volumen vacío al beber: HydraPak Stow, Salomon Soft Flask y CNOC Vecto.", ["HydraPak Stow 1L", "Salomon Soft Flask 500ml", "HydraPak Seeker 2L", "CNOC Vecto 2L"], false, null, false],
  ["hidratacion-filtros-botellas", "product-type", "mejores-pastillas-potabilizadoras-agua-montana", "mejores pastillas potabilizadoras agua", "Mejores Pastillas Potabilizadoras de Agua (Backup 15 g)", "El respaldo químico de 15 gramos contra virus y emergencias cuando falla o se congela tu filtro mecánico: Katadyn Micropur Forte y Aquatabs.", ["Katadyn Micropur Forte MF 1T", "Aquatabs NaDCC", "Lifesystems Chlorine Dioxide"], false, null, false],
  ["hidratacion-filtros-botellas", "product-type", "mejores-bolsas-hidratacion-2l-3l-mochila", "mejores bolsas hidratacion mochila", "Mejores Bolsas de Hidratación 2L y 3L para Mochila Trekking", "Comparamos facilidad de secado, peso y válvulas sin goteo de CamelBak Crux, Osprey Hydraulics LT y HydraPak Shape-Shift en Amazon.", ["CamelBak Crux 2L", "Osprey Hydraulics LT 2.5L", "HydraPak Shape-Shift 3L"], false, null, false],
  ["cocina-hornillos-utensilios", "product-type", "mejores-hornillos-alcohol-titanio-ultraligeros", "mejores hornillos alcohol ultraligeros", "Mejores Hornillos de Alcohol y Leña de Titanio Ultraligeros", "Alternativas sin cartuchos de gas para viajar en avión o travesías minimalistas: Trangia Mini, Toaks Siphon Titanio y Lixada plegable.", ["Toaks Titanium Siphon Alcohol", "Trangia Spirit Burner", "Lixada Hornillo Leña Titanio"], false, null, false],
  ["cocina-hornillos-utensilios", "product-type", "mejores-cucharas-mango-largo-cubiertos-titanio", "mejores cucharas titanio mango largo", "Mejores Cucharas Mango Largo y Cubiertos Titanio (15 g)", "Come comida liofilizada directo de la bolsa sin mancharte los nudillos sumando 15 gramos: Toaks Long Handle Spoon, Sea to Summit y Keith.", ["Toaks Titanium Long Handle Spoon", "Sea to Summit Alpha Light Long", "Keith Titanium Spork"], false, null, false],
  ["cocina-hornillos-utensilios", "product-type", "mejores-tazas-titanio-pared-simple-ultraligeras", "mejores tazas titanio senderismo", "Mejores Tazas de Titanio Pared Simple para Fuego Directo", "Sirven como taza de café y mini-olla de 450 ml en apenas 65–75 gramos: Toaks 450ml, Snow Peak Titanium Single y Lixada 450ml.", ["Toaks Titanium 450ml Cup", "Snow Peak Titanium Single 450", "Lixada Taza Titanio 450ml"], false, null, false],
  ["organizacion-accesorios-ultraligeros", "product-type", "mejores-cubos-compresion-organizar-mochila-viaje", "mejores cubos compresion mochila", "Mejores Cubos de Compresión Ultraligeros para Mochila", "Mantén tu ropa separada y comprimida en mochilas de 35–45L sumando menos de 120 g: Osprey Ultralight Packing Cubes y Gonex compresión.", ["Osprey Ultralight Packing Cube Set", "Sea to Summit Garment Mesh Cell", "Gonex Cubos Compresión"], false, null, false],
  ["organizacion-accesorios-ultraligeros", "product-type", "mejores-toallas-microfibra-ultraligeras-secado-rapido", "mejores toallas microfibra ultraligeras", "Mejores Toallas de Microfibra Ultraligeras Secado Rápido", "Baja de 350 g de una toalla de algodón a 45–80 g en Camino de Santiago y trekking: Sea to Summit Airlite, Pocket Towel y PackTowl Nano.", ["Sea to Summit Airlite Towel", "Sea to Summit Pocket Towel", "PackTowl Personal Ultralite"], false, null, false],
  ["organizacion-accesorios-ultraligeros", "product-type", "mejores-crampones-ligeros-microspikes-nieve-trekking", "mejores crampones ligeros microspikes", "Mejores Crampones Ligeros y Microspikes para Senderismo", "Tracción en nieve pisada y hielo en primavera con solo 320–400 g: comparamos Kahtoola MICROspikes, Hillsound Trail Crampon y Nortec Trail.", ["Kahtoola MICROspikes", "Hillsound Trail Crampon", "Nortec Trail Crampones"], false, null, false],
  ["organizacion-accesorios-ultraligeros", "product-type", "mejores-calcetines-lana-merina-antiampollas-trekking", "mejores calcetines lana merina trekking", "Mejores Calcetines de Lana Merina Antiampollas para Trekking", "Menos mudas en la mochila porque no cogen olor en 3 días: comparamos Darn Tough Hiker Micro Crew, Smartwool Hike Classic y Danish Endurance.", ["Darn Tough Hiker Micro Crew", "Smartwool Hike Classic Merino", "Danish Endurance Merino Trekking"], false, null, false],
  ["organizacion-accesorios-ultraligeros", "product-type", "mejores-navajas-multiusos-ultraligeras-senderismo", "mejores navajas ultraligeras senderismo", "Mejores Navajas Multiusos Ultraligeras (21 a 45 g) Montaña", "Olvida multiherramientas de 250 g: Victorinox Classic SD (21 g), Opinel Nº6/Nº8 (35–46 g) y Victorinox Compact para cortar, reparar y comer.", ["Victorinox Classic SD", "Opinel Nº8 Inox", "Victorinox Compact"], false, null, false],
  ["calculadora-peso-planificacion", "product-type", "mejores-kits-equipamiento-ultraligero-principiantes-amazon", "kit equipamiento ultraligero barato amazon", "Mejor Kit Ultraligero Completo en Amazon (Menos de 5 kg Base)", "Configuración completa verificada gramo a gramo (mochila, tienda, saco, esterilla, hornillo y filtro) para armar un equipo ultraligero real sin arruinarte.", ["Naturehike Rock 60L+5L", "Naturehike Cloud Up 2", "Naturehike CW280", "BRS-3000T", "Sawyer Squeeze"], false, null, true],

  // =========================================================================
  // 16 BRAND GUIDES (16 specialist outdoor brands on Amazon)
  // =========================================================================
  ["mochilas-senderismo-trekking", "brand", "mejores-mochilas-osprey-comparativa-modelos", "mejores mochilas osprey", "Mejores Mochilas Osprey: Comparativa de Gamas y Cuál Elegir", "Guía completa de la línea Osprey en Amazon: diferencias reales entre AirScape (Talon/Kestrel), AirSpeed (Hikelite/Stratos/Exos) y Anti-Gravity (Atmos).", ["Osprey Talon 22", "Osprey Stratos 36", "Osprey Exos 48", "Osprey Atmos AG 65", "Osprey Farpoint 40"], false, null, true],
  ["mochilas-senderismo-trekking", "brand", "mejores-mochilas-deuter-comparativa-gamas", "mejores mochilas deuter", "Mejores Mochilas Deuter: Comparativa Aircomfort vs Aircontact", "Comparamos todos los modelos estrella de Deuter en Amazon: Speed Lite, AC Lite, Futura, Futura Pro y Aircontact Core por peso y talla SL/EL.", ["Deuter Speed Lite 25", "Deuter Futura 32", "Deuter Futura Pro 36", "Deuter Aircontact Core 50+10"], false, null, false],
  ["tiendas-refugios-ultraligeros", "brand", "mejores-productos-naturehike-ultraligeros-amazon", "mejores productos naturehike amazon", "Mejores Productos Naturehike Ultraligeros en Amazon", "Catálogo completo calidad-precio de Naturehike: mochilas Rock 60L, tiendas Cloud Up 2 y Mongar 2, sacos CW280/CW400 y esterillas R5.8.", ["Naturehike Cloud Up 2", "Naturehike Rock 60L+5L", "Naturehike CW280", "Naturehike Esterilla R5.8"], false, null, true],
  ["mochilas-senderismo-trekking", "brand", "mejores-mochilas-the-north-face-senderismo-viaje", "mejores mochilas the north face trekking", "Mejores Mochilas The North Face de Trekking y Aventura", "Diferencias entre las gamas técnicas de montaña (Terra, Trail Lite) y viaje/día (Borealis, Base Camp Voyager) de The North Face en Amazon.", ["The North Face Terra 55", "The North Face Trail Lite 24", "The North Face Trail Lite 36", "The North Face Borealis Classic"], false, null, false],
  ["organizacion-accesorios-ultraligeros", "brand", "mejores-productos-sea-to-summit-ultraligeros", "mejores productos sea to summit", "Mejores Productos Sea to Summit para Aligerar tu Mochila", "Guía de compra de la marca australiana en Amazon: bolsas estancas Ultra-Sil, colchonetas Ether Light XT, sacos Spark, almohadas Aeros y toallas.", ["Sea to Summit Ultra-Sil Dry Bag", "Sea to Summit Ether Light XT", "Sea to Summit Spark", "Sea to Summit Aeros Ultralight"], false, null, true],
  ["bastones-iluminacion-orientacion", "brand", "mejores-bastones-frontales-black-diamond-amazon", "mejores productos black diamond senderismo", "Mejores Bastones y Frontales Black Diamond en Amazon", "Analizamos los bastones Distance Carbon Z, Trail Ergo Cork y frontales IP67 Spot 400-R y Storm 500-R de Black Diamond para montaña exigente.", ["Black Diamond Distance Carbon Z", "Black Diamond Trail Ergo Cork", "Black Diamond Spot 400-R", "Black Diamond Storm 500-R"], false, null, false],
  ["sacos-dormir-descanso", "brand", "mejores-esterillas-therm-a-rest-comparativa-valor-r", "mejores esterillas therm a rest", "Mejores Esterillas Therm-a-Rest: XLite vs XTherm vs Z Lite", "Guía completa de Therm-a-Rest en Amazon: compara peso en gramos, Valor R ASTM y confort entre NeoAir XLite NXT, XTherm NXT y Z Lite Sol.", ["Therm-a-Rest NeoAir XLite NXT", "Therm-a-Rest NeoAir XTherm NXT", "Therm-a-Rest Z Lite Sol"], false, null, false],
  ["bastones-iluminacion-orientacion", "brand", "mejores-linternas-frontales-petzl-comparativa", "mejores linternas frontales petzl", "Mejores Linternas Frontales Petzl: Bindi, Tikka, Actik y Swift", "Qué frontal Petzl elegir según peso y ruta nocturna: comparamos Bindi (35 g), Tikkina, Tikka Core, Actik Core (600 lm) y Swift RL (1100 lm).", ["Petzl Actik Core", "Petzl Swift RL", "Petzl Bindi", "Petzl Tikka Core"], false, null, false],
  ["cocina-hornillos-utensilios", "brand", "mejores-hornillos-tiendas-msr-trekking-amazon", "mejores productos msr trekking", "Mejores Hornillos y Tiendas MSR para Trekking en Amazon", "Catálogo clave de MSR: hornillos PocketRocket 2, Deluxe y WindBurner junto a las tiendas icónicas Hubba Hubba NX y Elixir 2.", ["MSR PocketRocket 2", "MSR PocketRocket Deluxe", "MSR Hubba Hubba NX", "MSR Elixir 2"], false, null, false],
  ["cocina-hornillos-utensilios", "brand", "mejores-hornillos-jetboil-comparativa-modelos", "mejores hornillos jetboil", "Mejores Hornillos Jetboil: Flash vs Stash vs Zip vs MightyMo", "Comparamos peso, eficiencia FluxRing y velocidad de ebullición en toda la gama Jetboil disponible en Amazon España y USA.", ["Jetboil Flash", "Jetboil Stash", "Jetboil Zip", "Jetboil MightyMo"], false, null, false],
  ["bastones-iluminacion-orientacion", "brand", "mejores-bastones-trekking-leki-comparativa", "mejores bastones trekking leki", "Mejores Bastones de Trekking Leki: Carbono vs Aluminio", "Guía de compra de bastones Leki en Amazon: sistema SpeedLock, empuñaduras Aergon Air y diferencias entre Makalu FX Carbon, Khumbu y Legacy Lite.", ["Leki Makalu FX Carbon", "Leki Legacy Lite", "Leki Khumbu Lite"], false, null, false],
  ["tiendas-refugios-ultraligeros", "brand", "mejores-mochilas-tiendas-sacos-ferrino-montana", "mejores productos ferrino montana", "Mejores Mochilas, Tiendas y Sacos Ferrino en Amazon", "Análisis de la histórica marca alpina italiana: mochilas Finisterre 38, tiendas Lightent Pro y sacos de plumón Lightec por peso y fiabilidad.", ["Ferrino Finisterre 38", "Ferrino Lightent 2 Pro", "Ferrino Lightec 800 Duvet"], false, null, false],
  ["mochilas-senderismo-trekking", "brand", "mejores-mochilas-gregory-senderismo-expedicion", "mejores mochilas gregory trekking", "Mejores Mochilas Gregory: Zulu, Jade, Paragon y Baltoro", "Analizamos las suspensiones dinámicas FreeFloat de Gregory en Amazon y cuándo elegirlas frente a Osprey y Deuter según el peso de tu carga.", ["Gregory Zulu 30", "Gregory Jade 28", "Gregory Baltoro 65", "Gregory Paragon 48"], false, null, false],
  ["mochilas-senderismo-trekking", "brand", "mejores-mochilas-chalecos-salomon-senderismo", "mejores mochilas salomon senderismo", "Mejores Mochilas Salomon Ligeras para Senderismo y Fast Hiking", "Comparativa de las mochilas más ligeras de Salomon en Amazon: Trailblazer 20, Trailblazer 30 y chalecos XA/Active Skin para caminar rápido.", ["Salomon Trailblazer 20", "Salomon Trailblazer 30", "Salomon Active Skin 8"], false, null, false],
  ["bastones-iluminacion-orientacion", "brand", "mejores-frontales-powerbanks-nitecore-ultraligeros", "mejores productos nitecore ultraligeros", "Mejores Frontales y Powerbanks Nitecore Ultraligeros", "La marca favorita de la comunidad ultralight en electrónica: analizamos NU25 UL (45 g), NU35, NB10000 Gen2 (150 g) y NB20000 en Amazon.", ["Nitecore NU25 UL", "Nitecore NB10000 Gen2", "Nitecore NB20000", "Nitecore NU35"], false, null, false],
  ["cocina-hornillos-utensilios", "brand", "mejores-ollas-tazas-cubiertos-toaks-titanio", "mejores productos toaks titanio", "Mejores Ollas, Tazas y Accesorios Toaks de Titanio", "Guía completa del catálogo ultraligero Toaks en Amazon: ollas 550ml Light y 750ml, taza 450ml, cuchara mango largo y piquetas de titanio.", ["Toaks Titanium 750ml", "Toaks Titanium 550ml Light", "Toaks Titanium 450ml Cup", "Toaks Long Handle Spoon"], false, null, false],

  // =========================================================================
  // 20 VS-COMPARISON HEAD-TO-HEAD DUELS
  // =========================================================================
  ["mochilas-senderismo-trekking", "vs-comparison", "osprey-talon-22-vs-deuter-speed-lite-25", "osprey talon 22 vs deuter speed lite 25", "Osprey Talon 22 vs Deuter Speed Lite 25: ¿Cuál Comprar?", "Duelo directo de las dos mejores mochilas ligeras de 1 día en Amazon: peso real, bolsillos, espalda AirScape vs Lite y veredicto por perfil.", ["Osprey Talon 22", "Deuter Speed Lite 25"], false, null, false],
  ["mochilas-senderismo-trekking", "vs-comparison", "osprey-atmos-ag-65-vs-deuter-aircontact-core-60", "osprey atmos ag 65 vs deuter aircontact", "Osprey Atmos AG 65 vs Deuter Aircontact Core: Gran Carga", "Comparamos cara a cara las dos reinas de las travesías pesadas: suspensión Anti-Gravity vs Aircontact, peso en vacío, durabilidad y precio.", ["Osprey Atmos AG 65", "Deuter Aircontact Core 50+10"], false, null, false],
  ["mochilas-senderismo-trekking", "vs-comparison", "osprey-exos-48-vs-naturehike-rock-60l", "osprey exos 48 vs naturehike rock 60l", "Osprey Exos 48 vs Naturehike Rock 60L: Duelo Ultraligero", "Comparamos peso (1.26 kg vs 1.16 kg), confort lumbar, ventilación y diferencia de precio entre la reina ultraligera de Osprey y Naturehike.", ["Osprey Exos 48", "Naturehike Rock 60L+5L"], false, null, false],
  ["mochilas-senderismo-trekking", "vs-comparison", "osprey-stratos-36-vs-deuter-futura-pro-36", "osprey stratos 36 vs deuter futura pro 36", "Osprey Stratos 36 vs Deuter Futura Pro 36: Camino y Refugios", "Las dos favoritas de 36 litros con espalda de malla tensada frente a frente: peso, transpiración, organización y veredicto para el Camino.", ["Osprey Stratos 36", "Deuter Futura Pro 36"], false, null, false],
  ["mochilas-senderismo-trekking", "vs-comparison", "osprey-farpoint-40-vs-the-north-face-base-camp-voyager", "osprey farpoint 40 vs base camp voyager", "Osprey Farpoint 40 vs TNF Base Camp Voyager: Cabina Avión", "Comparamos las dos mejores mochilas de viaje de aventura de 40L: ergonomía al caminar kilómetros, impermeabilidad y peso en vacío.", ["Osprey Farpoint 40", "The North Face Base Camp Voyager"], false, null, false],
  ["mochilas-senderismo-trekking", "vs-comparison", "osprey-vs-deuter-comparativa-marcas-mochilas", "osprey vs deuter cual es mejor", "Osprey vs Deuter: Comparativa de Peso, Espalda y Garantía", "Diferencias reales entre las dos marcas líderes en mochilas de montaña: filosofía de diseño, sistemas de ventilación, tallas y garantía de por vida.", ["Osprey Talon 22", "Deuter Futura 32", "Osprey Atmos AG 65", "Deuter Aircontact Core 50+10"], false, null, false],
  ["tiendas-refugios-ultraligeros", "vs-comparison", "naturehike-cloud-up-2-vs-mongar-2", "naturehike cloud up 2 vs mongar 2", "Naturehike Cloud Up 2 vs Mongar 2: Peso vs Habitabilidad", "¿Ahorrar 350 g con entrada frontal o ganar dos puertas y más espacio interior? Comparativa técnica definitiva para elegir entre las dos reinas.", ["Naturehike Cloud Up 2", "Naturehike Mongar 2"], false, null, false],
  ["tiendas-refugios-ultraligeros", "vs-comparison", "naturehike-cloud-up-2-vs-ferrino-lightent-2-pro", "naturehike cloud up 2 vs ferrino lightent 2 pro", "Naturehike Cloud Up 2 vs Ferrino Lightent 2 Pro: Comparativa", "Autoportante ligera asiática frente a túnel alpino europeo: comparamos peso, montaje bajo lluvia, resistencia al viento y precio en Amazon.", ["Naturehike Cloud Up 2", "Ferrino Lightent 2 Pro"], false, null, false],
  ["sacos-dormir-descanso", "vs-comparison", "therm-a-rest-neoair-xlite-nxt-vs-sea-to-summit-ether-light-xt", "neoair xlite nxt vs ether light xt", "Therm-a-Rest NeoAir XLite NXT vs Sea to Summit Ether Light XT", "Duelo de colchonetas ultraligeras: 370 g y Valor R 4.5 de Therm-a-Rest frente a los 10 cm de confort para dormir de lado de Sea to Summit.", ["Therm-a-Rest NeoAir XLite NXT", "Sea to Summit Ether Light XT"], false, null, false],
  ["sacos-dormir-descanso", "vs-comparison", "therm-a-rest-z-lite-sol-vs-naturehike-esterilla-ixpe", "therm a rest z lite sol vs naturehike", "Therm-a-Rest Z Lite Sol vs Naturehike Espuma IXPE Plegable", "¿Compensa pagar el doble por la original de Therm-a-Rest? Comparamos densidad de espuma, Valor R real, peso y durabilidad tras meses de uso.", ["Therm-a-Rest Z Lite Sol", "Naturehike Esterilla IXPE"], false, null, false],
  ["sacos-dormir-descanso", "vs-comparison", "naturehike-cw280-vs-aegismax-nano-plumon", "naturehike cw280 vs aegismax nano", "Naturehike CW280 vs AEGISMAX Nano: Duelo de Sacos Ultraligeros", "Los dos sacos de plumón sub-600 g más populares de Amazon frente a frente: peso, ancho interior, cremallera, temperatura confort y compresión.", ["Naturehike CW280", "AEGISMAX Nano"], false, null, false],
  ["bastones-iluminacion-orientacion", "vs-comparison", "black-diamond-distance-carbon-z-vs-leki-makalu-fx-carbon", "black diamond distance carbon z vs leki makalu fx", "Black Diamond Distance Carbon Z vs Leki Makalu FX Carbon", "Ligereza extrema de longitud fija (280 g) frente a regulación milimétrica y máxima robustez alpina (508 g): cuál elegir según tus rutas.", ["Black Diamond Distance Carbon Z", "Leki Makalu FX Carbon"], false, null, false],
  ["bastones-iluminacion-orientacion", "vs-comparison", "trekology-trek-z-vs-trailbuddy-bastones-aluminio", "trekology trek z vs trailbuddy", "Trekology Trek-Z vs TrailBuddy: Duelo de Bastones Económicos", "Plegables en Z frente a telescópicos de 3 tramos en aluminio 7075: comparamos peso, volumen en mochila, agarre y resistencia en Amazon.", ["Trekology Trek-Z", "TrailBuddy Aluminio 7075"], false, null, false],
  ["bastones-iluminacion-orientacion", "vs-comparison", "petzl-actik-core-vs-black-diamond-spot-400", "petzl actik core vs black diamond spot 400", "Petzl Actik Core vs Black Diamond Spot 400-R: ¿Cuál Elegir?", "600 lúmenes híbridos de Petzl contra la impermeabilidad IP67 y ligereza (73 g) de Black Diamond: comparativa real para montaña.", ["Petzl Actik Core", "Black Diamond Spot 400-R"], false, null, false],
  ["bastones-iluminacion-orientacion", "vs-comparison", "nitecore-nu25-ul-vs-petzl-bindi-ultraligera", "nitecore nu25 ul vs petzl bindi", "Nitecore NU25 UL vs Petzl Bindi: Duelo Frontal Sub-50 g", "45 g y 400 lúmenes USB-C frente a 35 g y simplicidad minimalista: comparamos autonomía, comodidad de cinta y luz roja en refugios.", ["Nitecore NU25 UL", "Petzl Bindi"], false, null, false],
  ["hidratacion-filtros-botellas", "vs-comparison", "sawyer-squeeze-vs-katadyn-befree-comparativa", "sawyer squeeze vs katadyn befree", "Sawyer Squeeze vs Katadyn BeFree: ¿Qué Filtro Comprar?", "Vida útil de 378.000 litros y rosca estándar de Sawyer frente al caudal rapidísimo y 63 g del Katadyn BeFree: tabla comparativa definitiva.", ["Sawyer Squeeze", "Katadyn BeFree 1.0L"], false, null, false],
  ["hidratacion-filtros-botellas", "vs-comparison", "sawyer-squeeze-vs-lifestraw-peak-series", "sawyer squeeze vs lifestraw peak", "Sawyer Squeeze vs LifeStraw Peak Series: Filtro de Montaña", "Comparamos peso, facilidad de retrolavado, resistencia de la bolsa y velocidad de filtrado entre los dos líderes de fibra hueca en Amazon.", ["Sawyer Squeeze", "LifeStraw Peak Squeeze"], false, null, false],
  ["cocina-hornillos-utensilios", "vs-comparison", "brs-3000t-vs-msr-pocketrocket-2", "brs 3000t vs msr pocketrocket 2", "BRS-3000T (25 g) vs MSR PocketRocket 2 (73 g): Comparativa", "¿Compensa ahorrar 48 gramos y 35 euros con el BRS-3000T o merece la pena la fiabilidad y estabilidad del MSR PocketRocket 2?", ["BRS-3000T", "MSR PocketRocket 2"], false, null, false],
  ["cocina-hornillos-utensilios", "vs-comparison", "msr-pocketrocket-deluxe-vs-soto-windmaster", "msr pocketrocket deluxe vs soto windmaster", "MSR PocketRocket Deluxe vs Soto WindMaster: Viento y Frío", "Los dos mejores hornillos con regulador de presión del mundo cara a cara: peso, eficiencia real con rachas fuertes y soportes de olla.", ["MSR PocketRocket Deluxe", "Soto WindMaster"], false, null, false],
  ["cocina-hornillos-utensilios", "vs-comparison", "jetboil-flash-vs-msr-windburner", "jetboil flash vs msr windburner", "Jetboil Flash vs MSR WindBurner: Sistemas de Cocina Rápida", "Velocidad récord de ebullición de Jetboil frente a la resistencia total al viento de quemador radiante del MSR WindBurner en alta montaña.", ["Jetboil Flash", "MSR WindBurner"], false, null, false],
];

// =========================================================================
// 140 INFORMATIONAL ARTICLES (Google Trends + Evergreen Spanish queries, 0 images)
// Tuple: [cluster, slug, primaryKeyword, title, metaDescription, day1Flag]
// =========================================================================
const INFO_RAW = [
  // Cluster 8: calculadora-peso-planificacion (24 informational, 5 Day-1)
  ["calculadora-peso-planificacion", "cuanto-debe-pesar-mochila-senderismo-segun-peso-corporal", "cuanto debe pesar una mochila de senderismo", "¿Cuánto Debe Pesar una Mochila de Senderismo? Tabla por Peso", "Descubre exactamente cuántos kilos puedes cargar según tu peso corporal (de 50 a 100 kg) aplicando la regla biomecánica del 10% y 15%.", true],
  ["calculadora-peso-planificacion", "cuanto-debe-pesar-mochila-camino-de-santiago", "cuanto debe pesar mochila camino de santiago", "¿Cuánto Debe Pesar la Mochila del Camino de Santiago?", "Aplica la regla del 10% en el Camino de Santiago con desglose gramo a gramo por categorías para evitar tendinitis y ampollas.", true],
  ["calculadora-peso-planificacion", "lista-peso-mochila-camino-santiago-verano", "que llevar camino de santiago verano peso", "Lista y Peso Exacto para el Camino de Santiago en Verano (< 6 kg)", "Checklist verificada gramo a gramo para caminar el Camino de Santiago en verano por debajo de 6 kg de peso base sin olvidar nada esencial.", true],
  ["calculadora-peso-planificacion", "lista-peso-mochila-camino-santiago-invierno", "que llevar camino de santiago invierno peso", "Lista y Peso de Mochila para el Camino de Santiago en Invierno", "Cómo equiparte para lluvia y frío en el Camino de Santiago entre noviembre y marzo manteniendo la mochila por debajo de 7.5 kg.", false],
  ["calculadora-peso-planificacion", "que-es-peso-base-ultralight-como-bajar-5-kg", "que es el peso base senderismo ultraligero", "Qué Es el Peso Base (Base Weight) y Cómo Bajar de 5 kg", "Aprende a diferenciar Peso Base, Consumibles y Skin-Out Weight y sigue el método paso a paso para pasar a equipo ultraligero real.", true],
  ["calculadora-peso-planificacion", "como-bajar-mochila-14-kg-a-7-kg-sin-gastar-fortuna", "como reducir peso mochila trekking barato", "Cómo Bajar tu Mochila de 14 kg a 7 kg Sin Gastar una Fortuna", "Plan escalonado de aligeramiento: los primeros 3 kilos son gratis eliminando duplicados y los siguientes 4 con cambios inteligentes.", true],
  ["calculadora-peso-planificacion", "los-3-grandes-trekking-ultraligero-big-three", "los 3 grandes trekking ultraligero big three", "Los 3 Grandes del Trekking (Big Three): Dónde Cortar 3 Kilos", "Por qué mochila, sistema de sueño y refugio deciden el 65% de tu peso base y en qué orden conviene renovarlos primero.", false],
  ["calculadora-peso-planificacion", "lista-peso-mochila-excursion-senderismo-1-dia", "que llevar mochila senderismo 1 dia peso", "Qué Llevar y Cuánto Pesa una Mochila de Senderismo de 1 Día", "Desglose completo en gramos para excursiones de jornada completa en verano e invierno (objetivo 2.5 a 4.5 kg con agua incluida).", false],
  ["calculadora-peso-planificacion", "lista-peso-mochila-trekking-fin-de-semana-refugio", "que llevar trekking fin de semana refugio", "Lista y Peso Ideal de Mochila para Fin de Semana en Refugio", "Equipamiento optimizado para travesías de 2 a 3 días durmiendo en refugios guardados de montaña con menos de 6.5 kg totales.", false],
  ["calculadora-peso-planificacion", "lista-peso-mochila-acampada-autonoma-3-5-dias", "lista equipaje trekking autonomo varios dias", "Lista y Peso de Mochila para Trekking Autónomo (3 a 5 Días)", "Cómo cuadrar tienda, saco, esterilla, cocina, agua y comida para 3 a 5 días de autonomía total por debajo de 11–12 kg en espalda.", false],
  ["calculadora-peso-planificacion", "lista-peso-mochila-pirineos-gr11-carros-de-foc", "que llevar mochila carros de foc gr11 pirineos", "Lista y Peso de Mochila para Pirineos (GR-11 y Carros de Foc)", "Claves de peso, abrigo ante tormentas vespertinas y agua en alta montaña pirenaica para rutas de refugio o vivac estival.", false],
  ["calculadora-peso-planificacion", "lista-peso-mochila-picos-de-europa-anillo-vindio", "que llevar mochila picos de europa trekking", "Lista y Peso de Mochila para Picos de Europa en Verano", "Terreno calizo técnico, escasez de fuentes en altura y niebla rápida: cuánto debe pesar tu equipo y cuánta agua cargar en Picos.", false],
  ["calculadora-peso-planificacion", "lista-peso-mochila-torres-del-paine-circuito-w", "que llevar mochila torres del paine circuito w", "Lista y Peso de Mochila para Torres del Paine (Circuito W y O)", "Viento patagónico de 80 km/h, lluvia horizontal y refugios vs camping: checklist real en gramos para Patagonia chilena.", false],
  ["calculadora-peso-planificacion", "lista-peso-mochila-camino-inca-salkantay-trek", "que llevar mochila camino inca salkantay peso", "Lista y Peso de Mochila para Camino Inca y Salkantay Trek", "Cómo adaptarte a pasos de 4.600 m en Perú respetando el límite de peso de porteadores y manteniendo ligera tu mochila de día.", false],
  ["calculadora-peso-planificacion", "cuanto-debe-pesar-mochila-ninos-senderismo-edad", "cuanto debe pesar mochila nino senderismo", "¿Cuánto Debe Pesar la Mochila de un Niño en Senderismo?", "Tabla pediátrica y biomecánica segura por edad y peso (límite 5%–10%) para iniciar a niños y adolescentes en la montaña sin sobrecargas.", false],
  ["calculadora-peso-planificacion", "cosas-por-si-acaso-que-mas-pesan-en-la-mochila", "errores peso mochila senderismo que dejar en casa", "15 Cosas 'Por Si Acaso' que Más Pesan y Debes Dejar en Casa", "Auditoría real de los objetos redundantes que suman 3.5 kilos inútiles a cualquier mochila novata y cómo sustituirlos.", false],
  ["calculadora-peso-planificacion", "como-pesar-equipo-montana-casa-auditoria-gramos", "como pesar equipo senderismo hoja calculo", "Cómo Pesar Todo tu Equipo de Montaña y Auditar Cada Gramo", "Guía práctica para catalogar cada pieza con báscula de cocina, detectar fugas de peso y crear tu hoja de ruta ultraligera.", false],
  ["calculadora-peso-planificacion", "impacto-mochila-pesada-rodillas-lumbares-calorias", "como afecta peso mochila rodillas espalda", "Cómo Afecta el Peso de la Mochila a Rodillas, Lumbares y Gasto", "Datos biomecánicos sobre fuerza de compresión articular en bajadas y cuántas calorías extra consumes por cada kilo innecesario.", false],
  ["calculadora-peso-planificacion", "que-llevar-mochila-viaje-mochilero-40l-sin-facturar", "que llevar mochila 40 litros viaje sin facturar", "Qué Llevar en una Mochila Mochilera de 40L Sin Facturar", "Lista probada de menos de 7.5 kg para viajar de 2 a 4 semanas por Europa, Asia o Latinoamérica cumpliendo medidas de cabina.", false],
  ["calculadora-peso-planificacion", "transporte-mochilas-etapa-camino-vs-cargar-equipo", "transporte mochilas camino de santiago vs cargar", "Transporte de Mochilas Etapa a Etapa vs Cargarla: Cuándo Compensa", "Análisis objetivo de peso, costes, lesiones previas y qué llevar en tu mochila de ataque de 15–20L si contratas traslado diario.", false],
  ["calculadora-peso-planificacion", "lista-peso-equipo-vivac-ligero-primera-vez", "equipo necesario para hacer vivac ligero peso", "Lista y Peso del Equipo para Hacer Vivac Ligero por Primera Vez", "Cómo dormir al raso con seguridad por debajo de 4.5 kg base: funda de vivac, esterilla, saco adecuado y elección de emplazamiento.", false],
  ["calculadora-peso-planificacion", "como-repartir-peso-equipo-compartido-pareja-grupo", "como repartir peso mochila trekking pareja", "Cómo Repartir el Peso Compartido al Caminar en Pareja o Grupo", "División justa de tienda, cocina, filtro y botiquín para bajar 1.2–1.8 kg por persona equilibrando la carga según el peso corporal.", false],
  ["calculadora-peso-planificacion", "entrenamiento-mochila-lastrada-rucking-preparar-trekking", "como entrenar con mochila pesada senderismo", "Cómo Entrenar con Mochila Lastrada (Rucking) Antes de tu Ruta", "Plan progresivo de 6 semanas para fortalecer trapecios, core y pies con carga gradual sin lesionarte antes de una gran travesía.", false],
  ["calculadora-peso-planificacion", "checklist-revision-peso-24-horas-antes-trekking", "checklist final mochila antes de salir ruta", "Checklist Final de Peso 24 Horas Antes de Empezar tu Travesía", "Protocolo rápido en 10 pasos para revisar agua, baterías, capas, botiquín y peso total en báscula la tarde previa a la salida.", false],

  // Cluster 1: mochilas-senderismo-trekking (18 informational, 4 Day-1)
  ["mochilas-senderismo-trekking", "como-medir-longitud-torso-elegir-talla-mochila", "como medir torso para talla mochila trekking", "Cómo Medir tu Torso para Elegir la Talla Exacta de Mochila", "Aprende a medir de la vértebra C7 a la cresta ilíaca en 2 minutos para que el cinturón lumbar cargue el 80% del peso sin dolor.", true],
  ["mochilas-senderismo-trekking", "como-ajustar-correas-cinturon-lumbar-mochila-trekking", "como ajustar mochila senderismo correas", "Cómo Ajustar Correas, Cinturón Lumbar y Tensores de Carga", "El orden exacto de 5 pasos para ajustar una mochila técnica de montaña y descargar tus hombros desde el primer kilómetro.", true],
  ["mochilas-senderismo-trekking", "que-capacidad-litros-mochila-elegir-segun-dias", "que capacidad litros mochila trekking elegir", "Qué Capacidad de Mochila Elegir (20L, 30L, 40L, 50L, 65L)", "Tabla comparativa de litros recomendados según duración, estación y tipo de alojamiento para evitar comprar una mochila demasiado grande.", true],
  ["mochilas-senderismo-trekking", "como-distribuir-peso-dentro-mochila-centro-gravedad", "como organizar y distribuir peso mochila senderismo", "Cómo Distribuir el Peso Dentro de la Mochila (Centro de Gravedad)", "Mapa por 4 zonas internas (base, espalda media, frontal y tapa) para equilibrar la carga y evitar tirones lumbares en subidas y bajadas.", true],
  ["mochilas-senderismo-trekking", "espalda-malla-tensada-vs-espuma-contacto-mochila", "espalda malla tensada vs espuma mochila trekking", "Espalda de Malla Tensada vs Espuma Pegada: Peso y Sudor", "Comparamos ventilación, centro de gravedad, volumen útil y peso extra entre sistemas como AirSpeed/Aircomfort frente a AirScape.", false],
  ["mochilas-senderismo-trekking", "como-impermeabilizar-mochila-bolsa-liner-vs-funda", "bolsa estanca interior vs cubremochilas lluvia", "Bolsa Liner Interior vs Cubremochilas: Cómo Proteger de Lluvia", "Por qué la funda exterior se queda corta con lluvia lateral y cómo combinarla con una bolsa estanca interna de 40 gramos.", false],
  ["mochilas-senderismo-trekking", "como-lavar-mantener-mochila-trekking-sin-danar-dwr", "como lavar mochila trekking senderismo", "Cómo Lavar y Mantener una Mochila Técnica Sin Dañar el DWR", "Guía paso a paso para limpiar sudor, salitre y barro en bañera sin arruinar el poliuretano interior ni las hebillas de tu mochila.", false],
  ["mochilas-senderismo-trekking", "como-viajar-avion-mochila-trekking-cabina-facturar", "viajar en avion con mochila trekking cabina", "Cómo Viajar en Avión con Mochila de Trekking (Cabina vs Bodega)", "Límites reales de 55x40x20 cm, cómo proteger correas si facturas y qué objetos de montaña están prohibidos en equipaje de mano.", false],
  ["mochilas-senderismo-trekking", "mochilas-con-bastidor-vs-frameless-ultraligeras", "mochila con bastidor vs sin estructura frameless", "Mochilas con Bastidor vs Frameless Ultraligeras: Límite de Peso", "Cuándo tiene sentido dar el salto a una mochila sin estructura de 450 g y por qué por encima de 8–9 kg necesitas bastidor metálico.", false],
  ["mochilas-senderismo-trekking", "diferencias-mochilas-senderismo-mujer-anatomia", "diferencia mochila senderismo mujer y hombre", "Mochilas de Senderismo para Mujer: Qué Cambia Realmente", "Analizamos curvas de hombreras en S, longitud de espalda, ángulo del cinturón pélvico y por qué los hombres de torso corto también las usan.", false],
  ["mochilas-senderismo-trekking", "tejidos-mochila-dyneema-ultra-200-nylon-robic-denier", "diferencia tejidos mochila nylon robic dyneema denier", "Tejidos de Mochila: Qué Significan Denier (D), Robic y Dyneema", "Guía clara para entender si un tejido 100D, 210D Robic o 500D Cordura aguantará roca caliza sin añadir medio kilo innecesario.", false],
  ["mochilas-senderismo-trekking", "como-colocar-bastones-esterilla-exterior-mochila", "como atar esterilla y bastones a la mochila", "Cómo Sujetar Bastones, Esterilla y Tienda Fuera de la Mochila", "Técnicas limpias de sujeción exterior para que nada golpee tus piernas, enganche ramas ni desestabilice el centro de gravedad.", false],
  ["mochilas-senderismo-trekking", "por-que-duelen-hombros-trapecios-con-la-mochila", "dolor hombros espalda mochila senderismo solucion", "Por Qué Te Duelen los Hombros con la Mochila y Cómo Solucionarlo", "Diagnóstico de los 5 errores de ajuste y sobrecarga que provocan ardor en trapecios y hormigueo en brazos al caminar.", false],
  ["mochilas-senderismo-trekking", "como-reparar-hebilla-cremallera-desgarro-mochila-ruta", "como reparar hebilla rota mochila en ruta", "Cómo Reparar Hebillas, Cremalleras y Desgarros en Plena Ruta", "Kit de emergencia de 25 gramos (cinta Tenacious Tape, bridas, paracord y hebilla de campo) para salvar una travesía.", false],
  ["mochilas-senderismo-trekking", "mochila-carga-superior-vs-acceso-frontal-cremallera", "mochila acceso frontal vs superior trekking", "Mochila de Carga Superior vs Acceso Frontal: Peso y Orden", "Cuántos gramos añade una cremallera perimetral tipo maleta y cuándo compensa por comodidad en albergues o campamentos.", false],
  ["mochilas-senderismo-trekking", "peso-vacio-ideal-mochila-segun-litraje", "cuanto pesa una mochila vacia trekking", "Peso Ideal en Vacío de una Mochila Según sus Litros", "Tabla de referencia para detectar si tu mochila actual pesa demasiado antes siquiera de meter una sola prenda dentro.", false],
  ["mochilas-senderismo-trekking", "como-evitar-sudor-espalda-senderismo-verano", "como evitar sudar espalda con mochila senderismo", "Cómo Reducir el Sudor en la Espalda al Caminar con Mochila", "Comparativa real entre respaldos ventilados, camisetas técnicas y pausas estratégicas para evitar enfriamientos al coronar puertos.", false],
  ["mochilas-senderismo-trekking", "cinturon-lumbar-bolsillos-que-llevar-acceso-rapido", "que llevar bolsillos cinturon mochila trekking", "Qué Llevar en el Cinturón Lumbar y Bolsillos Exteriores", "Organiza snacks, móvil, crema solar, frontal y mapa para no quitarte la mochila en cada parada corta.", false],

  // Cluster 2: sacos-dormir-descanso (18 informational, 4 Day-1)
  ["sacos-dormir-descanso", "como-leer-norma-iso-23537-temperaturas-saco-dormir", "norma iso 23537 temperatura confort limite saco dormir", "Norma ISO 23537 en Sacos de Dormir: Confort, Límite y Extrema", "Aprende a elegir la temperatura real de tu saco según tu metabolismo y no pasar frío fiándote de la cifra extrema del fabricante.", true],
  ["sacos-dormir-descanso", "saco-dormir-plumon-vs-sintetico-peso-humedad", "saco de dormir plumon vs sintetico ventajas", "Saco de Plumón vs Fibra Sintética: Peso, Volumen y Humedad", "Comparativa técnica honesta en gramos, compresión, vida útil y comportamiento bajo condensación para decidir cuál va en tu mochila.", true],
  ["sacos-dormir-descanso", "que-es-fill-power-cuin-saco-dormir-cuanto-peso-ahorra", "que es fill power cuin saco dormir", "Qué Es el Fill Power (600 a 900 cuin) y Cuánto Peso Ahorra", "Entiende la relación entre calidad del plumón, proporción 90/10 vs 80/20 y cómo un 800 cuin ahorra 300 gramos frente a un 600 cuin.", true],
  ["sacos-dormir-descanso", "que-es-valor-r-astm-esterillas-tabla-temperaturas", "que es el valor r esterilla tabla temperaturas", "Qué Es el Valor R (ASTM F3340) en Esterillas y Tabla Térmica", "Por qué un gran saco fracasa sobre una esterilla con Valor R bajo y qué cifra exacta necesitas para verano, 3 estaciones o nieve.", true],
  ["sacos-dormir-descanso", "quilt-edredon-trekking-vs-saco-momia-peso", "quilt trekking vs saco de dormir diferencias", "Quilt (Edredón de Trekking) vs Saco Momia: ¿Cuánto Ahorras?", "El plumón aplastado debajo de tu espalda no aísla: descubre cómo un quilt recorta 200–350 g y cómo evitar corrientes de aire frío.", false],
  ["sacos-dormir-descanso", "como-combinar-esterilla-espuma-mas-hinchable-invierno", "sumar valor r dos esterillas acampada invierno", "Cómo Sumar el Valor R Combinando Espuma + Hinchable en Frío", "Fórmula aditiva real de aislamiento bajo cero y en qué orden apilar la esterilla de espuma y la colchoneta hinchable sobre nieve.", false],
  ["sacos-dormir-descanso", "como-lavar-guardar-saco-dormir-plumon-sin-perder-loft", "como lavar y guardar saco dormir plumas", "Cómo Lavar y Guardar un Saco de Plumón Sin Destruir su Loft", "Por qué nunca debes almacenarlo comprimido en casa, qué detergente usar y el truco de las pelotas de tenis en secadora.", false],
  ["sacos-dormir-descanso", "como-evitar-frio-durmiendo-tienda-trucos-sin-peso", "como no pasar frio saco dormir acampada", "Cómo Dormir Más Caliente en Tienda Sin Cargar Más Peso", "Diez técnicas prácticas probadas: botella de agua caliente, comida grasa antes de dormir, calcetines secos y control de humedad.", false],
  ["sacos-dormir-descanso", "como-reparar-pinchazo-esterilla-hinchable-en-montana", "como reparar pinchazo colchoneta hinchable camping", "Cómo Localizar y Reparar un Pinchazo de Esterilla en Ruta", "Protocolo rápido en campamento con parches adhesivos Tenacious Tape o Seam Grip para no dormir directamente sobre la piedra fría.", false],
  ["sacos-dormir-descanso", "que-llevar-dormir-albergues-camino-santiago-mes-a-mes", "saco de dormir o sabana camino de santiago", "Saco Ligero o Saco Sábana en Albergues del Camino de Santiago", "Calendario mes a mes según calefacción de albergues públicos, mantas disponibles y cómo ahorrar 400 gramos entre junio y septiembre.", false],
  ["sacos-dormir-descanso", "como-inflar-esterilla-sin-humedad-bolsa-bomba", "por que no inflar esterilla con la boca humedad", "Por Qué Inflar tu Esterilla con Bolsa Bomba Evita Moho y Frío", "La condensación del aliento daña el aislamiento interior en frío: cómo usar una bolsa estanca infladora multifunción de 50 g.", false],
  ["sacos-dormir-descanso", "plumon-hidrofugo-vs-normal-merece-la-pena", "plumon hidrofugo tratado vs normal saco dormir", "Plumón Hidrófugo Tratado vs Plumón Estándar: Mitos y Realidad", "Cuánto tiempo resiste realmente el plumón DWR ante condensación de tienda y cuándo sigue siendo mejor llevar una bolsa estanca.", false],
  ["sacos-dormir-descanso", "tamano-comprimido-saco-dormir-cuantos-litros-ocupa", "cuantos litros ocupa un saco de dormir en la mochila", "Cuántos Litros Ocupa tu Saco en la Mochila y Cómo Empacarlo", "Comparativa de volumen (de 2.5L a 12L) y por qué empacar el saco suelto al fondo de una bolsa liner aprovecha mejor el espacio.", false],
  ["sacos-dormir-descanso", "esterilla-momia-vs-rectangular-peso-confort", "esterilla momia vs rectangular trekking", "Esterilla Momia vs Rectangular: ¿Cuántos Gramos Ahorras?", "Diferencia real de peso (80–160 g) frente a la comodidad si duermes de lado o te mueves mucho durante la noche en montaña.", false],
  ["sacos-dormir-descanso", "esterilla-corta-torso-ultralight-como-usarla", "esterilla corta torso ultralight mochila pies", "Esterilla Corta de Torso (120 cm): Cómo Usarla con tu Mochila", "El truco clásico ultraligero que quita 150 g colocando la mochila vacía bajo tus piernas y cuándo conviene evitarlo en invierno.", false],
  ["sacos-dormir-descanso", "cuanto-dura-saco-dormir-sintetico-vs-plumon", "vida util saco dormir plumon vs fibra sintetica", "Vida Útil de un Saco Sintético vs Plumón Tras Múltiples Rutas", "Por qué la compresión repetida degrada el aislamiento sintético en 3–5 años mientras el plumón bien cuidado supera los 15 años.", false],
  ["sacos-dormir-descanso", "ropa-para-dormir-en-saco-cuanto-abrigo-poner", "que ropa ponerse para dormir en saco de dormir", "Qué Ropa Llevar para Dormir Dentro del Saco (Mitos de Abrigo)", "¿Es verdad que dormir desnudo calienta más? Desmontamos el mito con física térmica y te damos el conjunto seco de 240 g ideal.", false],
  ["sacos-dormir-descanso", "como-elegir-talla-largo-ancho-saco-dormir", "como elegir talla largo saco de dormir", "Cómo Elegir la Talla de tu Saco Sin Arrastrar Espacio Frío", "Un saco demasiado largo crea bolsas de aire frío en los pies y suma gramos extra: guía exacta según tu estatura y postura.", false],

  // Cluster 3: tiendas-refugios-ultraligeros (16 informational, 3 Day-1)
  ["tiendas-refugios-ultraligeros", "tienda-autoportante-vs-bastones-trekking-peso-viento", "tienda autoportante vs tienda con bastones trekking", "Tienda Autoportante vs Tienda con Bastones: Peso y Viento", "Comparamos facilidad de montaje en roca, estabilidad en tormenta y ahorro de 500–800 gramos entre ambos diseños de refugio.", true],
  ["tiendas-refugios-ultraligeros", "como-evitar-condensacion-tienda-campana-ultraligera", "como evitar condensacion tienda campana", "Cómo Reducir la Condensación en Tiendas Ultraligeras", "Siete reglas de ventilación, elección de terreno lejos de ríos y tensión de vientos para amanecer seco incluso en tiendas monocapa.", true],
  ["tiendas-refugios-ultraligeros", "que-es-footprint-tyvek-policro-peso-tienda", "footprint tyvek policro suelo tienda campana", "Footprint de Tyvek o Policro: ¿Cuántos Gramos Ahorra?", "Cuándo necesitas un suelo protector adicional, cuánto pesa cada material (45 g Policro vs 150 g Tyvek) y cómo cortarlo a medida.", true],
  ["tiendas-refugios-ultraligeros", "columna-de-agua-mm-real-tienda-campana-lluvia", "que es columna de agua mm tienda campana", "Columna de Agua (mm HH) en Tiendas: Qué Cifra Necesitas", "Por qué una tienda ultraligera de 1.500–2.000 mm siliconada aguanta tormentas mejor que una barata de 5.000 mm mal sellada.", false],
  ["tiendas-refugios-ultraligeros", "silnylon-vs-silpoly-vs-dyneema-tiendas-ultraligeras", "diferencia silnylon silpoly dyneema tienda campana", "Silnylon vs Silpoly vs Dyneema (DCF): Tejidos de Tienda UL", "Comparamos absorción de agua, estiramiento nocturno bajo lluvia, volumen en la mochila y precio por gramo ahorrado.", false],
  ["tiendas-refugios-ultraligeros", "tienda-ultraligera-vs-tarp-funda-vivac-gramos", "tienda campana vs tarp y funda vivac", "Tienda Ultraligera vs Tarp + Vivac: Duelo de Gramos y Clima", "Tabla honesta de ahorro de peso (500–900 g) frente a protección contra mosquitos, lluvia lateral y curva de aprendizaje.", false],
  ["tiendas-refugios-ultraligeros", "como-montar-tienda-con-viento-fuerte-montana", "como acampar con viento fuerte tienda campana", "Cómo Montar y Orientar tu Tienda con Viento Fuerte en Montaña", "Orientación aerodinámica, ángulo de piquetas a 45°, anclaje con rocas ('little rock big rock') y tensado de vientos clave.", false],
  ["tiendas-refugios-ultraligeros", "tienda-1-plaza-vs-2-plazas-para-caminar-solo", "tienda 1 plaza vs 2 plazas para una persona", "Tienda de 1 Plaza vs 2 Plazas Caminando Solo: ¿Compensa el Peso?", "Cuándo merece la pena cargar 250–350 g extra para meter tu mochila dentro y moverte cómodo en días de lluvia continua.", false],
  ["tiendas-refugios-ultraligeros", "peso-minimo-trail-weight-vs-peso-empaquetado-tienda", "diferencia peso minimo y peso empaquetado tienda", "Peso Mínimo (Trail Weight) vs Peso Empaquetado en Tiendas", "Cómo evitar trucos comerciales al comparar fichas de tiendas y qué incluye exactamente cada cifra en báscula.", false],
  ["tiendas-refugios-ultraligeros", "normativa-vivac-acampada-nocturna-espana-parques", "donde se puede hacer vivac legalmente espana", "Normativa de Vivac y Acampada Nocturna en Montaña en España", "Diferencia legal entre acampada libre y vivac al anochecer, altitudes permitidas en Pirineos, Picos y Sierra Nevada.", false],
  ["tiendas-refugios-ultraligeros", "como-secar-empaquetar-tienda-mojada-sin-mojar-mochila", "como guardar tienda campana mojada en mochila", "Cómo Guardar una Tienda Mojada Sin Empapar el Resto del Equipo", "Usa el bolsillo exterior de malla, separa doble techo de habitación interior y evita sumar 400 g de agua atrapada.", false],
  ["tiendas-refugios-ultraligeros", "cuantas-piquetas-llevar-tipos-terreno-nieve-roca", "tipos de piquetas tienda campana segun terreno", "Qué Piquetas Llevar Según Terreno (Hierba, Roca, Arena y Nieve)", "Combina piquetas en Y de aluminio y de titanio para ahorrar peso y asegurar agarre en cualquier suelo de montaña.", false],
  ["tiendas-refugios-ultraligeros", "como-sellar-costuras-tienda-silnylon-impermeabilidad", "como sellar costuras tienda campana silicona", "Cómo Sellar Costuras de una Tienda Silnylon o PU Paso a Paso", "Diferencia entre sellador de silicona y poliuretano para evitar goteras en costuras críticas tras varias temporadas.", false],
  ["tiendas-refugios-ultraligeros", "hamaca-ultraligera-vs-tienda-campana-trekking", "hamaca camping vs tienda campana senderismo", "Hamaca Ultraligera vs Tienda en Trekking: Peso Real con Underquilt", "Por qué dormir en hamaca rara vez ahorra peso en montaña por encima de la línea de árboles al sumar tarp y aislante inferior.", false],
  ["tiendas-refugios-ultraligeros", "donde-elegir-sitio-acampar-montana-seguridad", "como elegir lugar para acampar en montana", "Cómo Elegir el Sitio Ideal de Acampada (Viento, Agua y Frío)", "Evita bolsas de aire frío en fondos de valle, cauces secos y ramas muertas ('widowmakers') para dormir seguro y seco.", false],
  ["tiendas-refugios-ultraligeros", "como-reparar-varilla-rota-tienda-campana-ruta", "como reparar varilla rota tienda campana", "Cómo Reparar una Varilla Rota o Desgarro de Tienda en Ruta", "Lleva un casquillo de aluminio de 12 gramos y cinta reparadora para solucionar roturas por vendaval en 3 minutos.", false],

  // Cluster 4: bastones-iluminacion-orientacion (16 informational, 3 Day-1)
  ["bastones-iluminacion-orientacion", "altura-exacta-bastones-trekking-llano-subida-bajada", "a que altura regular bastones de trekking", "A Qué Altura Regular los Bastones de Trekking (Fórmula Exacta)", "Tabla por estatura (de 1.50 m a 1.95 m) y cuántos centímetros acortar en subida o alargar en bajadas pronunciadas.", true],
  ["bastones-iluminacion-orientacion", "bastones-carbono-vs-aluminio-peso-rotura", "bastones trekking carbono vs aluminio diferencias", "Bastones de Carbono vs Aluminio 7075: Peso, Vibración y Rotura", "Ahorro real de 100–200 g frente a tolerancia a impactos entre rocas y cómo elegir según tu peso corporal y terreno.", true],
  ["bastones-iluminacion-orientacion", "cuantos-lumenes-necesita-linterna-frontal-senderismo", "cuantos lumenes necesita frontal senderismo", "Cuántos Lúmenes Reales Necesitas en un Frontal de Montaña", "Por qué 200–450 lúmenes bien regulados superan a frontales chinos de '5.000 lm' y cómo interpretar la norma ANSI FL1.", true],
  ["bastones-iluminacion-orientacion", "cuanto-peso-descargan-bastones-trekking-rodillas", "beneficios bastones trekking rodillas bajadas", "Cuánto Impacto Descargan los Bastones de Tus Rodillas (Datos)", "Evidencia biomecánica: hasta un 25% menos carga articular en descensos con mochila y mejor equilibrio en cruces de río.", false],
  ["bastones-iluminacion-orientacion", "bastones-plegables-z-vs-telescopicos-3-tramos", "bastones plegables z vs telescopicos trekking", "Bastones Plegables en Z vs Telescópicos de 3 Tramos", "Comparamos tamaño plegado en mochila, rango de ajuste de altura, resistencia lateral y facilidad de reparación en viaje.", false],
  ["bastones-iluminacion-orientacion", "viajar-avion-bastones-trekking-cabina-normativa", "se pueden llevar bastones trekking en avion cabina", "¿Se Pueden Llevar Bastones de Trekking en Cabina de Avión?", "Normativa actual de aeropuertos europeos y americanos (AENA/TSA), por qué suelen confiscarlos y alternativas para no facturar.", false],
  ["bastones-iluminacion-orientacion", "como-usar-dragonera-bastones-trekking-correctamente", "como poner la mano en dragonera baston trekking", "Cómo Usar la Dragonera de los Bastones para No Cansar Manos", "El gesto de abajo hacia arriba que transfiere el empuje a la muñeca evitando tendinitis y ampollas en la palma.", false],
  ["bastones-iluminacion-orientacion", "para-que-sirve-luz-roja-frontal-albergues-refugios", "para que sirve luz roja linterna frontal", "Para Qué Sirve la Luz Roja en Albergues, Refugios y Vivac", "Etiqueta nocturna en el Camino de Santiago y alta montaña: conserva tu visión nocturna sin despertar a nadie a las 5:30 AM.", false],
  ["bastones-iluminacion-orientacion", "cuantos-mah-powerbank-necesitas-travesia-dias", "cuantos mah powerbank necesito senderismo", "Cuántos mAh de Powerbank Necesitas Según los Días de Ruta", "Cálculo real de eficiencia (65%–70% utilizable) para saber si bastan 5.000 mAh (100 g), 10.000 mAh (150 g) o 20.000 mAh.", false],
  ["bastones-iluminacion-orientacion", "efecto-frio-baterias-movil-frontal-montana", "como proteger bateria movil frio montana", "Cómo Evitar que el Frío Agote tu Móvil y Frontal en Montaña", "Por qué las celdas Li-ion caen al 0% bajo cero y el hábito de guardar móvil, powerbank y frontal dentro del saco por la noche.", false],
  ["bastones-iluminacion-orientacion", "ahorrar-bateria-movil-gps-rutas-varios-dias", "como ahorrar bateria movil usando gps senderismo", "Cómo Ahorrar Batería Usando el Móvil como GPS en Travesías", "Configuración exacta (modo avión, mapas offline, brillo y caché) para lograr 3–4 días de navegación con una sola carga.", false],
  ["bastones-iluminacion-orientacion", "rosetas-tacos-goma-bastones-cuando-usarlos", "cuando usar tacos goma y rosetas bastones trekking", "Tacos de Goma y Rosetas en Bastones: Cuándo Poner Cada Uno", "Evita resbalar en asfalto, dañar senderos o clavar el bastón hasta el mango en nieve blanda cambiando accesorios de 15 g.", false],
  ["bastones-iluminacion-orientacion", "empanadura-corcho-vs-espuma-eva-bastones", "empunadura corcho vs eva bastones trekking", "Empuñadura de Corcho vs Espuma EVA en Bastones de Trekking", "Comparamos absorción de sudor, peso en gramos, durabilidad y confort en rutas calurosas frente a etapas con lluvia.", false],
  ["bastones-iluminacion-orientacion", "frontal-bateria-recargable-usb-c-vs-pilas-aaa", "linterna frontal recargable vs pilas aaa montana", "Linterna Frontal Recargable USB-C vs Pilas AAA en Montaña", "Diferencia de peso total con repuestos, comportamiento en frío extremo y ventaja de los sistemas híbridos tipo Petzl Core.", false],
  ["bastones-iluminacion-orientacion", "un-baston-vs-dos-bastones-senderismo-diferencia", "caminar con un baston o dos bastones senderismo", "¿Caminar con Un Bastón o con Dos? Ergonomía y Asimetría", "Por qué llevar un solo bastón ahorra 150–250 g pero sobrecarga un lado del cuerpo en bajadas largas con mochila pesada.", false],
  ["bastones-iluminacion-orientacion", "comunicador-satelital-vs-movil-emergencias-peso", "comunicador satelital senderismo cuando hace falta", "Comunicador Satelital (100 g) vs Móvil: Seguridad Sin Cobertura", "Cuándo tiene sentido añadir 100 gramos de un dispositivo tipo inReach Mini en travesías remotas sin señal celular.", false],

  // Cluster 5: hidratacion-filtros-botellas (16 informational, 3 Day-1)
  ["hidratacion-filtros-botellas", "cuanta-agua-llevar-mochila-senderismo-formula-peso", "cuanta agua llevar senderismo peso", "Cuánta Agua Llevar en la Mochila: Fórmula por Hora y Calor", "Cada litro suma 1 kilo exacto: aprende a calcular tu hidratación por desnivel y temperatura para no deshidratarte ni cargar lastre.", true],
  ["hidratacion-filtros-botellas", "filtro-fibra-hueca-vs-pastillas-vs-uv-diferencias", "filtro fibra hueca vs pastillas potabilizadoras vs uv", "Filtro de Membrana vs Pastillas vs UV: Qué Elimina Cada Uno", "Tabla clara contra bacterias, protozoos (Giardia/Cryptosporidium) y virus para elegir el sistema más ligero según tu destino.", true],
  ["hidratacion-filtros-botellas", "como-proteger-filtro-agua-heladas-congelacion", "filtro agua congelado senderismo peligro", "Por Qué un Filtro Congelado Deja de Ser Seguro y Cómo Cuidarlo", "Las heladas rompen microscópicamente las fibras huecas sin que se note por fuera: cómo protegerlo de noche en tu saco.", true],
  ["hidratacion-filtros-botellas", "como-limpiar-retrolavado-backflush-filtro-agua", "como limpiar filtro sawyer squeeze backflush", "Cómo Hacer Retrolavado (Backflush) y Guardar tu Filtro de Agua", "Recupera el caudal original de fábrica en 2 minutos y desinféctalo correctamente antes de guardarlo hasta la próxima temporada.", false],
  ["hidratacion-filtros-botellas", "bolsa-hidratacion-camelbak-vs-botellas-laterales", "bolsa hidratacion vs botellas senderismo", "Bolsa de Hidratación vs Botellas Laterales: Pros, Contras y Peso", "Comparamos facilidad de relleno en fuentes, control del agua restante, congelación del tubo y gramos en vacío de cada opción.", false],
  ["hidratacion-filtros-botellas", "como-planificar-puntos-agua-ruta-ahorrar-kilos", "como planificar agua en ruta trekking ahorrar peso", "Cómo Planificar Fuentes en Ruta y Ahorrar 2 Kilos en la Espalda", "La estrategia 'camel up' (hidratarte bien en la fuente) y uso de mapas offline para cargar solo el agua necesaria hasta el próximo tramo.", false],
  ["hidratacion-filtros-botellas", "electrolitos-sales-minerales-trekking-peso-dosis", "electrolitos sales minerales senderismo calambres", "Electrolitos y Sales en Trekking: Dosificación y Peso Mínimo", "Evita hiponatremia y calambres en etapas calurosas llevando pastillas o sobres de 4 gramos que multiplican la eficacia de tu agua.", false],
  ["hidratacion-filtros-botellas", "cuanto-pesa-agua-botella-pet-vs-nalgene-vs-tpu", "peso botella pet smartwater vs nalgene vs soft flask", "Botella PET Reutilizable (35 g) vs Nalgene (177 g) vs TPU", "Por qué la comunidad ultralight usa botellas ligeras de rosca 28 mm compatibles con Sawyer y cuándo conviene una Nalgene rígida.", false],
  ["hidratacion-filtros-botellas", "filtrar-agua-por-gravedad-en-campamento-como-montar", "como hacer filtro agua por gravedad senderismo", "Cómo Montar un Filtro de Agua por Gravedad Sin Apretar", "Convierte tu Sawyer Squeeze y una bolsa de boca ancha en un sistema manos libres que filtra 2 litros en 3 minutos en campamento.", false],
  ["hidratacion-filtros-botellas", "beber-agua-nieve-arroyos-montana-riesgos-reales", "es seguro beber agua arroyos montana sin filtrar", "¿Es Seguro Beber de Arroyos de Alta Montaña Sin Filtrar?", "Riesgo real de ganado, fauna salvaje y Giardia incluso en aguas cristalinas y por qué 60 gramos de filtro evitan arruinar tu viaje.", false],
  ["hidratacion-filtros-botellas", "como-quitar-sabor-plastico-bolsa-hidratacion-limpieza", "como quitar sabor plastico bolsa hidratacion", "Cómo Quitar el Sabor a Plástico y Evitar Moho en Bolsas Hídricas", "Limpieza con bicarbonato, zumo de limón y el truco del congelador para mantener tu depósito libre de bacterias sin químicos.", false],
  ["hidratacion-filtros-botellas", "hervir-agua-montana-cuanto-tiempo-altitud", "cuanto tiempo hervir agua en montana para potabilizar", "Cuánto Tiempo Hervir Agua en Montaña Según la Altitud", "Desmontamos mitos de 10 minutos desperdiciando gas: basta 1 minuto de ebullición (3 min por encima de 2.000 m).", false],
  ["hidratacion-filtros-botellas", "como-evitar-que-se-congele-agua-en-mochila-invierno", "como evitar se congele agua senderismo invierno", "Cómo Evitar que Se Congele tu Agua al Caminar Bajo Cero", "Botellas boca abajo, fundas térmicas ligeras y por qué soplar el tubo de la bolsa de hidratación evita bloqueos de hielo.", false],
  ["hidratacion-filtros-botellas", "derretir-nieve-para-beber-consumo-gas-sales", "como derretir nieve para beber montana consumo gas", "Derretir Nieve para Agua en Invierno: Gasto Real de Gas y Sales", "Cuánto combustible extra debes calcular (hasta 40 g/litro), truco de la base de agua líquida y necesidad de remineralizar.", false],
  ["hidratacion-filtros-botellas", "hidratacion-camino-de-santiago-cuanto-cargar-etapa", "cuanta agua llevar camino de santiago", "Cuánta Agua Llevar en Cada Etapa del Camino de Santiago", "Por qué casi nunca necesitas más de 1 a 1.5 litros salvo en la Meseta en julio y agosto, ahorrando 1 kg cada mañana.", false],
  ["hidratacion-filtros-botellas", "agua-turbia-sedimentos-como-prefiltrar-en-montana", "como filtrar agua turbia con sedimentos trekking", "Cómo Prefiltrar Agua Turbia para No Obstruir tu Filtro en Ruta", "Usa un pañuelo Buff o filtro de café de 2 gramos y decantación previa para alargar años la vida de tu membrana de 0.1 micras.", false],

  // Cluster 6: cocina-hornillos-utensilios (16 informational, 3 Day-1)
  ["cocina-hornillos-utensilios", "cuanto-gas-consume-hornillo-montana-por-dia", "cuanto dura un cartucho de gas camping 100g 230g", "Cuánto Gas Consume tu Hornillo por Día (Cartuchos 100g y 230g)", "Tabla exacta de gramos de gas por hervido (6–9 g cada 500 ml) para llevar el cartucho justo y no cargar metal extra.", true],
  ["cocina-hornillos-utensilios", "gas-butano-vs-isobutano-propano-frio-altura", "por que falla hornillo gas frio altura isobutano", "Por Qué Falla el Gas en Frío y Altura (Mezcla Isobutano-Propano)", "Diferencia física de punto de ebullición entre butano (-0.5°C) e isobutano (-12°C) y qué bombona comprar para alta montaña.", true],
  ["cocina-hornillos-utensilios", "titanio-vs-aluminio-anodizado-ollas-trekking", "olla titanio vs aluminio camping diferencias", "Titanio vs Aluminio Anodizado en Cocina de Montaña: Peso y Calor", "Cuándo el titanio ahorra gramos hirviendo agua y por qué el aluminio reparte mejor el calor si cocinas guisos o pasta.", true],
  ["cocina-hornillos-utensilios", "como-saber-cuanto-gas-queda-en-un-cartucho", "como saber cuanto gas queda bombona camping", "Cómo Saber Cuánto Gas Queda en un Cartucho (Báscula y Agua)", "Tabla de peso tara de bombonas de 100 g, 230 g y 450 g más la prueba rápida de flotación antes de salir de casa.", false],
  ["cocina-hornillos-utensilios", "que-es-cold-soaking-hidratacion-frio-sin-hornillo", "que es cold soaking senderismo sin hornillo", "Qué Es el Cold Soaking (Comer Sin Hornillo) y Cuánto Ahorra", "Elimina 350–500 gramos de cocina y gas rehidratando cuscús, avena y puré en frío en un tarro de 40 g con recetas reales.", false],
  ["cocina-hornillos-utensilios", "comida-liofilizada-deshidratada-calorias-por-gramo", "comida ligera alta en calorias para trekking", "Comida de Trekking de Más de 450 kcal por 100 g (Guía Peso)", "Cómo elegir menús ligeros de alta densidad calórica (frutos secos, aceite de oliva, liofilizados) para bajar de 650 g de comida al día.", false],
  ["cocina-hornillos-utensilios", "cortavientos-hornillo-gas-seguridad-sobrecalentamiento", "cortavientos hornillo gas seguridad cartucho", "Uso Seguro de Cortavientos en Hornillos a Rosca Sin Peligro", "Cómo ahorrar un 35% de combustible con viento sin rodear jamás la bombona ni provocar sobrepresión peligrosa.", false],
  ["cocina-hornillos-utensilios", "como-ahorrar-gas-cocinando-montana-trucos", "como ahorrar gas cocinando camping montana", "7 Trucos para Ahorrar un 40% de Gas en Travesías de Montaña", "Llama media en lugar de máxima, tapa siempre puesta, rehidratación en funda térmica (pot cozy) y agua a temperatura ambiente.", false],
  ["cocina-hornillos-utensilios", "compatibilidad-roscas-cartuchos-gas-en417-valvula", "tipos roscas cartuchos gas camping en417", "Guía de Cartuchos de Gas: Rosca EN417 vs Easy Clic vs Perforable", "Evita llegar a otro país con un hornillo incompatible: identifica válvulas Lindal EN417 y qué se consigue en España y Latinoamérica.", false],
  ["cocina-hornillos-utensilios", "viajar-avion-hornillo-camping-normativa-gas", "se puede llevar hornillo camping en avion", "Cómo Viajar en Avión con tu Hornillo de Montaña (Normativa)", "Los cartuchos de gas están siempre prohibidos en vuelo: cómo limpiar el quemador para pasarlo sin problemas y comprar gas en destino.", false],
  ["cocina-hornillos-utensilios", "que-tamano-olla-elegir-550ml-750ml-900ml", "que tamano olla trekking elegir 550ml 750ml 900ml", "Olla de 550 ml, 750 ml o 900 ml: Qué Tamaño Cabe con tu Gas", "Comparamos capacidad útil, gramos y qué ollas permiten guardar dentro la bombona de 100 g o 230 g junto al hornillo.", false],
  ["cocina-hornillos-utensilios", "como-hacer-cafe-en-montana-opciones-ultraligeras", "como hacer cafe senderismo ligero trekking", "Cómo Hacer Buen Café en Montaña Cargando Menos de 30 Gramos", "Comparamos café soluble de especialidad, filtro plegable de 12 g y AeroPress Go por sabor, limpieza y peso en mochila.", false],
  ["cocina-hornillos-utensilios", "cocinar-con-hornillo-dentro-vestibulo-tienda-riesgos", "peligro cocinar dentro tienda campana monoxido", "Riesgos Reales de Cocinar en el Vestíbulo de la Tienda", "Monóxido de carbono e inflamabilidad del nylon: normas estrictas de ventilación si te sorprende un temporal prolongado.", false],
  ["cocina-hornillos-utensilios", "encendedor-mini-bic-vs-ferrocerio-vs-piezo-peso", "mechero mini bic vs ferrocerio senderismo peso", "Mechero Mini Bic (11 g) vs Ferrocerio vs Piezoeléctrico", "Por qué el encendido piezoeléctrico falla por encima de 2.500 m y cómo asegurar fuego en humedad con solo 11 gramos.", false],
  ["cocina-hornillos-utensilios", "como-limpiar-olla-titanio-en-montana-sin-jabon", "como lavar platos olla trekking sin contaminar", "Cómo Limpiar tu Olla en Montaña Sin Contaminar Ríos (LNT)", "Técnicas Leave No Trace con arena fina, nieve o agua caliente de enjuague y por qué basta una micro-esponja de 3 gramos.", false],
  ["cocina-hornillos-utensilios", "recetas-cenas-ultraligeras-supermercado-baratas", "recetas comida trekking barata supermercado", "6 Cenas Ultraligeras de Supermercado (Menos de 150 g y 2 €)", "Alternativas económicas a los sobres liofilizados de 10 € usando cuscús, fideos de arroz, puré de patata, atún en sobre y parmesano.", false],

  // Cluster 7: organizacion-accesorios-ultraligeros (16 informational, 3 Day-1)
  ["organizacion-accesorios-ultraligeros", "sistema-3-capas-ropa-montana-peso-ideal-prenda", "sistema 3 capas ropa montana peso ideal", "Sistema de 3 Capas en Montaña Optimizado al Gramo", "Cuánto debería pesar cada capa (primera térmica, polar/pluma y membrana) para ir abrigado todo el año cargando menos de 950 g.", true],
  ["organizacion-accesorios-ultraligeros", "lana-merina-vs-poliester-tecnico-trekking-peso", "lana merina vs poliester senderismo diferencias", "Lana Merina vs Poliéster Técnico: Olor, Secado y Gramaje", "Por qué 2 camisetas de merino pesan menos que 4 sintéticas en rutas de varios días y cuándo conviene mezcla merino-nylon.", true],
  ["organizacion-accesorios-ultraligeros", "como-armar-botiquin-senderismo-menos-180-gramos", "que llevar botiquin senderismo ligero lista", "Cómo Organizar un Botiquín de Senderismo en Menos de 180 g", "Lista exacta sin rellenos inútiles: ampollas, tiras de sutura, antihistamínico, analgésico, manta térmica y desinfectante.", true],
  ["organizacion-accesorios-ultraligeros", "prevencion-tratamiento-ampollas-camino-trekking", "como evitar ampollas senderismo camino santiago", "Prevención y Cuidado de Ampollas en Trekking y Camino", "El truco de la vaselina, calcetines sin costuras, esparadrapo Leukotape de 15 g y cómo actuar ante el primer punto caliente.", false],
  ["organizacion-accesorios-ultraligeros", "neceser-minimalista-ultraligero-bajar-500g-a-120g", "neceser ligero mochila senderismo viaje", "Neceser Ultraligero de Montaña: Baja de 500 g a 120 g", "Jabón sólido multiusos (cuerpo + ropa), cepillo corto, botes cuentagotas de 15 ml y trucos reales para viajar liviano.", false],
  ["organizacion-accesorios-ultraligeros", "poncho-impermeable-vs-chaqueta-membrana-peso", "poncho impermeable vs chubasquero senderismo", "Poncho Cubremochila vs Chaqueta Membrana: Peso y Sudor", "Cuándo un poncho de 150 g gana por ventilación en el Camino de Santiago y cuándo el viento de alta montaña exige membrana.", false],
  ["organizacion-accesorios-ultraligeros", "que-es-skin-out-weight-que-va-puesto-vs-mochila", "que es skin out weight senderismo ultraligero", "Qué Es el Skin-Out Weight (Peso Puesto vs Peso en Mochila)", "Por qué 1 kilo extra en tus botas cansa cinco veces más que 1 kilo en la espalda según estudios biomecánicos.", false],
  ["organizacion-accesorios-ultraligeros", "zapatillas-trail-running-vs-botas-trekking-peso", "zapatillas trail running vs botas montana peso", "Zapatillas de Trail Running vs Botas de Trekking: Peso y Secado", "Comparamos 650 g frente a 1.300 g en tus pies, protección de tobillo, drenaje de agua y cuándo siguen siendo necesarias las botas.", false],
  ["organizacion-accesorios-ultraligeros", "chaqueta-plumas-ultraligera-vs-fibra-sintetica-abrigo", "chaqueta plumon vs fibra sintetica montana", "Chaqueta de Plumón Ultraligera vs Fibra Sintética en Paradas", "Calor por gramo en descansos y campamento frente a transpiración caminando en frío húmedo.", false],
  ["organizacion-accesorios-ultraligeros", "como-organizar-mochila-bolsas-estancas-colores", "como organizar interior mochila bolsas estancas", "Organización Modular por Colores con Bolsas Estancas Ligeras", "Encuentra tu ropa seca, comida o electrónica a oscuras en 3 segundos usando 4 módulos estancos de distinto color.", false],
  ["organizacion-accesorios-ultraligeros", "cuanta-ropa-llevar-travesia-7-dias-sin-repetir-peso", "cuanta ropa llevar trekking 7 dias mochila", "Cuánta Ropa Llevar a una Travesía de 7 Días (Regla del 2+1)", "Lavar al llegar al albergue o río te permite caminar una semana o un mes entero exactamente con el mismo peso de ropa.", false],
  ["organizacion-accesorios-ultraligeros", "guantes-gorro-braga-cuello-peso-minimo-calor", "accesorios abrigo cabeza manos senderismo ligero", "Gorro, Braga Buff y Guantes: Máximo Calor en Solo 110 Gramos", "Proteger extremidades y cuello reduce drásticamente la necesidad de cargar chaquetas más pesadas en alta montaña.", false],
  ["organizacion-accesorios-ultraligeros", "gafas-sol-proteccion-solar-montana-formato-ligero", "crema solar gafas montana formato viaje ligero", "Protección Solar y Gafas Categoría 3-4 en Formato Ultraligero", "Por qué la radiación UV sube un 10% cada 1.000 m de altitud y cómo llevar crema y labial SPF 50 en menos de 45 gramos.", false],
  ["organizacion-accesorios-ultraligeros", "como-reducir-peso-camara-fotografia-en-senderismo", "como llevar camara fotos en mochila senderismo peso", "Cómo Llevar Equipo Fotográfico en Trekking Sin Destrozar tu Peso", "Alternativas entre móvil avanzado, cámara compacta APS-C, pinza de mochila y trípodes de carbono sub-600 g.", false],
  ["organizacion-accesorios-ultraligeros", "manta-termica-emergencia-como-usarla-bien-55g", "como usar manta termica emergencia lado dorado plateado", "Manta Térmica de Emergencia (55 g): Lado Plateado vs Dorado", "Cómo retener calor corporal ante hipotermia, proteger del sol extremo y por qué jamás debe faltar en tu botiquín.", false],
  ["organizacion-accesorios-ultraligeros", "kit-reparacion-ultraligero-50g-costura-cinta-bridas", "kit reparacion equipo montana ultraligero", "Kit de Reparación de Montaña en 50 Gramos (Cinta, Aguja y Cordino)", "Los 6 elementos diminutos que reparan pinchazos de esterilla, desgarros de plumas, suelas despegadas y hebillas rotas.", false],
];

// Verify raw array counts before building
if (TX_RAW.length !== 160) {
  throw new Error(`Expected 160 TX_RAW, got ${TX_RAW.length}`);
}
if (INFO_RAW.length !== 140) {
  throw new Error(`Expected 140 INFO_RAW, got ${INFO_RAW.length}`);
}

const txItems = TX_RAW.map((row) => {
  const [cluster, subtype, slug, primaryKeyword, title, metaDescription, amazonBrandsModels, requiresImage, uniqueVisualBrief, day1Flag] = row;
  return {
    type: "transactional",
    transactionalSubtype: subtype,
    cluster,
    slug,
    primaryKeyword,
    secondaryKeywords: [
      primaryKeyword,
      `${primaryKeyword} amazon`,
      `${amazonBrandsModels[0]} peso`,
      `comparativa ${cluster.replace(/-/g, " ")}`,
    ],
    searchIntentSummary: `Intención comercial (${subtype}) para ${primaryKeyword} comparando modelos reales en Amazon ES/US.`,
    title,
    metaDescription,
    amazonBrandsModels,
    targetWords: "1200-1800",
    minWords: 1100,
    requiresImage: Boolean(requiresImage),
    uniqueVisualBrief: requiresImage ? uniqueVisualBrief : null,
    _day1Preferred: Boolean(day1Flag || requiresImage),
  };
});

const infoItems = INFO_RAW.map((row) => {
  const [cluster, slug, primaryKeyword, title, metaDescription, day1Flag] = row;
  return {
    type: "informational",
    transactionalSubtype: null,
    cluster,
    slug,
    primaryKeyword,
    secondaryKeywords: [
      primaryKeyword,
      `${primaryKeyword} senderismo`,
      `peso mochila ${cluster.replace(/-/g, " ")}`,
    ],
    searchIntentSummary: `Intención informativa/educativa para resolver "${primaryKeyword}" con datos verificados y recomendaciones ligeras.`,
    title,
    metaDescription,
    amazonBrandsModels: [],
    targetWords: "900-1300",
    minWords: 850,
    requiresImage: false,
    uniqueVisualBrief: null,
    _day1Preferred: Boolean(day1Flag),
  };
});

// Pick exactly 60 Day-1 indexed items: 32 TX (all 20 with images + 12 more) + 28 INFO
const day1Tx = [];
const vaultTxPool = [];
for (const it of txItems) {
  if (it.requiresImage) day1Tx.push(it);
}
for (const it of txItems) {
  if (it.requiresImage) continue;
  if (it._day1Preferred && day1Tx.length < 32) day1Tx.push(it);
  else vaultTxPool.push(it);
}
while (day1Tx.length < 32 && vaultTxPool.length > 0) {
  day1Tx.push(vaultTxPool.shift());
}

const day1Info = [];
const vaultInfoPool = [];
for (const it of infoItems) {
  if (it._day1Preferred && day1Info.length < 28) day1Info.push(it);
  else vaultInfoPool.push(it);
}
while (day1Info.length < 28 && vaultInfoPool.length > 0) {
  day1Info.push(vaultInfoPool.shift());
}

if (day1Tx.length !== 32 || day1Info.length !== 28) {
  throw new Error(`Day-1 mismatch: tx=${day1Tx.length}, info=${day1Info.length}`);
}

const day1All = [...day1Tx, ...day1Info].map((it) => ({
  ...it,
  seoStatus: "indexed",
  releaseAt: LAUNCH,
}));

// Schedule 240 vault items (128 TX + 112 INFO) at 2/day over 120 days (2026-12-27 .. 2027-04-25)
// Ensuring NO two articles on the same day share the same cluster!
function scheduleVaultNoCollision(txPool, infoPool) {
  const scheduled = [];
  const txRem = [...txPool];
  const infoRem = [...infoPool];

  // Helper to pop item from pool whose cluster != forbiddenCluster, prioritizing largest remaining cluster
  function popBest(pool, forbiddenCluster) {
    const counts = new Map();
    for (const x of pool) counts.set(x.cluster, (counts.get(x.cluster) || 0) + 1);
    let bestIdx = -1;
    let bestScore = -1;
    for (let i = 0; i < pool.length; i++) {
      if (pool[i].cluster === forbiddenCluster) continue;
      const sc = counts.get(pool[i].cluster) || 0;
      if (sc > bestScore) {
        bestScore = sc;
        bestIdx = i;
      }
    }
    if (bestIdx === -1) return null;
    return pool.splice(bestIdx, 1)[0];
  }

  for (let dayOffset = 1; dayOffset <= 120; dayOffset++) {
    const dateIso = addDays(LAUNCH, dayOffset);
    let first = null;
    let second = null;

    if (txRem.length > 0 && infoRem.length > 0) {
      // Alternate starting pool slightly to keep distribution smooth
      if (dayOffset % 2 === 1) {
        first = popBest(txRem, null);
        second = popBest(infoRem, first.cluster);
        if (!second) {
          // Put first back and start with infoRem
          txRem.unshift(first);
          first = popBest(infoRem, null);
          second = popBest(txRem, first.cluster);
        }
      } else {
        first = popBest(infoRem, null);
        second = popBest(txRem, first.cluster);
        if (!second) {
          infoRem.unshift(first);
          first = popBest(txRem, null);
          second = popBest(infoRem, first.cluster);
        }
      }
    } else if (txRem.length >= 2) {
      first = popBest(txRem, null);
      second = popBest(txRem, first.cluster);
    } else if (infoRem.length >= 2) {
      first = popBest(infoRem, null);
      second = popBest(infoRem, first.cluster);
    }

    if (!first || !second || first.cluster === second.cluster) {
      throw new Error(`Could not pair day ${dayOffset} (${dateIso}) without cluster collision`);
    }

    scheduled.push({ ...first, seoStatus: "vault", releaseAt: dateIso });
    scheduled.push({ ...second, seoStatus: "vault", releaseAt: dateIso });
  }

  if (txRem.length > 0 || infoRem.length > 0) {
    throw new Error(`Unscheduled leftovers: tx=${txRem.length}, info=${infoRem.length}`);
  }
  return scheduled;
}

const vaultAll = scheduleVaultNoCollision(vaultTxPool, vaultInfoPool);

// Combine in canonical order: Day-1 (20 images first, then other Day-1 TX, then Day-1 INFO), then Vault chronologically
const combined = [...day1All, ...vaultAll];

// Build safe relatedClusterSlugs (4 links per article, strictly target.releaseAt <= item.releaseAt)
const byCluster = new Map();
for (const it of combined) {
  if (!byCluster.has(it.cluster)) byCluster.set(it.cluster, []);
  byCluster.get(it.cluster).push(it);
}

const finalPlan = combined.map((it, idx) => {
  const { _day1Preferred, ...clean } = it;
  const sameClusterEligible = (byCluster.get(it.cluster) || []).filter(
    (c) => c.slug !== it.slug && c.releaseAt <= it.releaseAt
  );
  const globalDay1Eligible = day1All.filter((c) => c.slug !== it.slug && c.releaseAt <= it.releaseAt);

  const picked = [];
  const seen = new Set([it.slug]);

  // Prefer same-cluster Day-1 pillars first, then recent same-cluster released items
  const sameDay1 = sameClusterEligible.filter((c) => c.seoStatus === "indexed");
  const sameEarlier = sameClusterEligible
    .filter((c) => c.seoStatus === "vault")
    .sort((a, b) => b.releaseAt.localeCompare(a.releaseAt));

  for (const cand of [...sameDay1, ...sameEarlier, ...globalDay1Eligible]) {
    if (seen.has(cand.slug)) continue;
    picked.push(cand.slug);
    seen.add(cand.slug);
    if (picked.length >= 4) break;
  }

  return {
    id: idx + 1,
    ...clean,
    relatedClusterSlugs: picked,
    status: "pending",
  };
});

const outDir = path.join(process.cwd(), "data");
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "seo-plan.json");
const lines = [
  "[",
  ...finalPlan.map((obj, i) => `  ${JSON.stringify(obj)}${i < finalPlan.length - 1 ? "," : ""}`),
  "]",
];
fs.writeFileSync(outPath, lines.join("\n") + "\n", "utf8");
console.log(`Generated ${outPath} with ${finalPlan.length} entries.`);
