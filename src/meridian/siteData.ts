export const BRAND = {
  name: "Meridian Athletic Works",
  short: "MERIDIAN",
  tagline: "Athletic Works",
  email: "enquiries@meridian-athletic.com",
  phone: "+44 (0) 20 7946 0192",
  address: "International B2B Manufacturing & Export Division",
};

export const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Catalogues", href: "#catalogue" },
  { label: "Manufacturing", href: "#capabilities" },
  { label: "Customization", href: "#customise" },
  { label: "From Brief to Box", href: "#process" },
  { label: "Quality", href: "#quality" },
  { label: "Certifications", href: "#certificates" },
  { label: "Buyer Experience", href: "#buyers" },
  { label: "Contact", href: "#quote" },
];

// Compact desktop navigation: the complete section list remains available
// through the More menu, while mobile and footer navigation use NAV_LINKS.
export const DESKTOP_PRIMARY_LINKS = [
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Catalogues", href: "#catalogue" },
  { label: "Manufacturing", href: "#capabilities" },
  { label: "Customization", href: "#customise" },
];

export const DESKTOP_MORE_LINKS = [
  { label: "From Brief to Box", href: "#process" },
  { label: "Quality", href: "#quality" },
  { label: "Certifications", href: "#certificates" },
  { label: "Buyer Experience", href: "#buyers" },
];

export const PEXELS = {
  hero: 12698205,
  designStudio: 36731337,
  designSketch: 36731187,
  fabricRolls: 4614203,
  fabricSwatches: 6580017,
  fabricTextures: 5504037,
  threads: 3984876,
  embroideryMachine: 14331366,
  needleMacro: 3763234,
  stripedFabric: 35150404,
  sewingHands: 4622205,
  sewingMachine: 5090712,
  sewingFloor: 31199588,
  sewingRows: 17710109,
  screenPrint: 33650433,
  screenPrintTwo: 27893067,
  printMachine: 9314012,
  packing: 8939788,
  boxes: 29653988,
};

export const pexelsUrl = (id: number | string, w = 900, h?: number) =>
  typeof id === "string"
    ? id
    : `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}${h ? `&h=${h}` : ""}`;

export interface ProductCollectionItem {
  id: string;
  ref: string;
  name: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  img: number | string;
  fabric: string;
  gsm: string;
  sizes: string;
  fits: string;
  printing: string[];
  embroidery: string[];
  customization: string[];
  customizerProductId: string;
  catalogueId: string;
}

export const PRODUCT_CATEGORIES = [
  "Football Jerseys",
  "Football Shorts",
  "Complete Football Kits",
  "Tracksuits",
  "Training Wear",
  "Polo Shirts",
  "Hoodies",
  "Sweatshirts",
  "Gym Apparel",
  "Compression Wear",
  "Basketball Uniforms",
  "Cricket Uniforms",
  "Teamwear",
  "Custom Sportswear",
] as const;

export const PRODUCT_COLLECTIONS: ProductCollectionItem[] = [
  {
    id: "prod-fb-jersey",
    ref: "MAW-FB-101",
    name: "Pro Matchday Football Jersey",
    category: "Football Jerseys",
    shortDesc:
      "Interlock performance match shirt with articulated raglan sleeves, laser-cut ventilation zones, and reinforced flatlock seams.",
    fullDesc:
      "Engineered for ninety-minute match play. Constructed from moisture-managing interlock polyester with zoned mesh underarm panels, custom collar construction, and full edge-to-edge sublimation or embroidered crest integration.",
    img: 28996586,
    fabric: "Interlock performance polyester / Air-mesh",
    gsm: "145 – 160 GSM",
    sizes: "XS, S, M, L, XL, XXL",
    fits: "Slim Fit · Athletic Fit · Regular Fit",
    printing: ["Sublimation printing", "Screen printing", "Heat-transfer printing"],
    embroidery: ["3D satin crest embroidery", "Woven appliqué badge"],
    customization: ["Full panel colourways", "Ribbed V or crew collar", "Player name & number", "Woven neck label"],
    customizerProductId: "football-jersey",
    catalogueId: "matchday",
  },
  {
    id: "prod-fb-shorts",
    ref: "MAW-FS-102",
    name: "Match & Academy Football Shorts",
    category: "Football Shorts",
    shortDesc:
      "Lightweight micro-interlock football shorts with internal drawcord waistband, articulated gusset, and contrast side panels.",
    fullDesc:
      "Cut for unrestricted stride and durability across match and training sessions. Features a reinforced multi-stitch elastic waistband, breathable mesh back yoke, and thigh crest or squad number placement.",
    img: 6580017,
    fabric: "Micro-interlock / 4-way stretch woven",
    gsm: "140 – 155 GSM",
    sizes: "XS, S, M, L, XL, XXL",
    fits: "Regular Fit · Athletic Fit",
    printing: ["Sublimation printing", "Heat-transfer squad numbers"],
    embroidery: ["Thigh club crest embroidery"],
    customization: ["Side panel striping", "Custom drawcord tips", "Hem piping", "Internal size label"],
    customizerProductId: "football-shorts",
    catalogueId: "matchday",
  },
  {
    id: "prod-fb-kit",
    ref: "MAW-FK-103",
    name: "Complete Club Matchday Kit",
    category: "Complete Football Kits",
    shortDesc:
      "Coordinated jersey and match short system developed from unified club artwork, colour-matched across fabrics and trims.",
    fullDesc:
      "A complete matchday uniform programme comprising shirt and shorts engineered in unison. Ensures consistent Pantone dye-lot matching between upper and lower garments, coordinated numbering, and player-packed presentation.",
    img: 40016710,
    fabric: "Interlock performance knit + micro-mesh",
    gsm: "145 GSM (Top) / 150 GSM (Short)",
    sizes: "XS, S, M, L, XL, XXL",
    fits: "Slim Fit · Athletic Fit · Regular Fit",
    printing: ["Full sublimation printing", "Heat-transfer names & numbers", "Screen printing"],
    embroidery: ["Chest & thigh embroidered badges"],
    customization: ["Coordinated home/away colourways", "Sponsor integration", "Squad-numbered polybags"],
    customizerProductId: "complete-kit",
    catalogueId: "matchday",
  },
  {
    id: "prod-tracksuit",
    ref: "MAW-TS-201",
    name: "Walkout & Travel Tracksuit",
    category: "Tracksuits",
    shortDesc:
      "Structured full-zip anthem jacket and tapered zip-ankle track pant in smooth double-knit tricot.",
    fullDesc:
      "Designed for team travel, touchline presentation, and pre-match walkouts. Built with a clean stand collar, custom engraved zip pullers, zipped welt pockets, and tapered legs with ankle zips.",
    img: 37124607,
    fabric: "Double-knit polyester tricot",
    gsm: "240 – 260 GSM",
    sizes: "XS, S, M, L, XL, XXL",
    fits: "Regular Fit · Slim Fit",
    printing: ["Screen printing", "Heat-transfer printing", "Sublimated lining panels"],
    embroidery: ["Chest crest embroidery", "Back collar wordmark"],
    customization: ["Contrast shoulder piping", "Custom zip pullers", "Ribbed cuffs & hem", "Woven neck label"],
    customizerProductId: "tracksuit",
    catalogueId: "warmup",
  },
  {
    id: "prod-training",
    ref: "MAW-TR-301",
    name: "In-Motion Performance Training Shirt",
    category: "Training Wear",
    shortDesc:
      "High-ventilation training top patterned for daily squad sessions, high-frequency washing, and repeat club orders.",
    fullDesc:
      "Built for the rigours of everyday pitch and conditioning work. Combines a snag-resistant micro-mesh body with ergonomic shoulder seams that stay flat during high-output training.",
    img: 8381735,
    fabric: "Micro-mesh performance polyester",
    gsm: "135 – 145 GSM",
    sizes: "XS, S, M, L, XL, XXL",
    fits: "Athletic Fit · Regular Fit",
    printing: ["Sublimation printing", "Screen printing", "Heat-transfer printing"],
    embroidery: ["Flat chest embroidery"],
    customization: ["Contrast raglan sleeves", "Staff/player colour coding", "Initials box on chest"],
    customizerProductId: "training-shirt",
    catalogueId: "training",
  },
  {
    id: "prod-polo",
    ref: "MAW-PL-302",
    name: "Club & Staff Pique Polo Shirt",
    category: "Polo Shirts",
    shortDesc:
      "Tailored collared polo in structured diamond pique knit with tipped rib collar, cuffed sleeves, and three-button placket.",
    fullDesc:
      "Created for coaching staff, travelling squads, academies, and supporter ranges. Features a non-curl flat-knit collar, dyed-to-match buttons, reinforced shoulder tape, and stepped side-vent hem.",
    img: 9517929,
    fabric: "Structured pique polyester / Cotton-poly pique",
    gsm: "180 – 200 GSM",
    sizes: "XS, S, M, L, XL, XXL",
    fits: "Regular Fit · Slim Fit",
    printing: ["Screen printing", "Heat-transfer printing"],
    embroidery: ["High-density chest crest", "Sleeve & back neck embroidery"],
    customization: ["Collar & cuff tipping stripes", "Custom engraved buttons", "Side-seam flag label"],
    customizerProductId: "polo-shirt",
    catalogueId: "teamwear",
  },
  {
    id: "prod-hoodie",
    ref: "MAW-HD-401",
    name: "Heavyweight Brushed Fleece Hoodie",
    category: "Hoodies",
    shortDesc:
      "Three-panel articulated hood, brushed thermal fleece interior, kangaroo pocket, and structured rib cuffs and hem.",
    fullDesc:
      "A cold-weather staple for sideline warm-ups, travel packs, and private-label athletic lifestyle collections. Engineered with anti-pill outer face yarn and heavy 2x2 rib trims.",
    img: 5504037,
    fabric: "Brushed performance fleece / Cotton-poly fleece",
    gsm: "290 – 320 GSM",
    sizes: "XS, S, M, L, XL, XXL",
    fits: "Regular Fit · Athletic Fit",
    printing: ["Screen printing", "High-density heat-transfer"],
    embroidery: ["3D puff or satin chest embroidery", "Sleeve emblem stitch"],
    customization: ["Contrast hood lining", "Metal or silicone drawcord aglets", "Woven hem patch"],
    customizerProductId: "hoodie",
    catalogueId: "warmup",
  },
  {
    id: "prod-sweatshirt",
    ref: "MAW-SW-402",
    name: "Athletic Crewneck Sweatshirt",
    category: "Sweatshirts",
    shortDesc:
      "Clean crew-neck training and travel sweatshirt with heritage V-stitch neck insert and raglan sleeve construction.",
    fullDesc:
      "Combines classic athletic crew tailoring with modern technical fleece stability. Ideal for coaching staff, academy travel uniforms, and retail merchandise programmes.",
    img: 5604029,
    fabric: "Loopback or brushed mid-weight fleece",
    gsm: "270 – 300 GSM",
    sizes: "XS, S, M, L, XL, XXL",
    fits: "Regular Fit · Slim Fit",
    printing: ["Screen printing", "Heat-transfer printing"],
    embroidery: ["Direct chest embroidery", "Appliqué tackle-twill lettering"],
    customization: ["Striped rib collar & cuffs", "Underarm gusset panels", "Custom neck tape"],
    customizerProductId: "sweatshirt",
    catalogueId: "teamwear",
  },
  {
    id: "prod-gym",
    ref: "MAW-GY-501",
    name: "Studio Performance Gym Apparel",
    category: "Gym Apparel",
    shortDesc:
      "4-way stretch technical gym tees, tanks, and studio separates patterned for articulated movement and private-label fitness brands.",
    fullDesc:
      "Developed for commercial fitness brands and strength-training ranges. Features a soft matte hand-feel, contoured drop-tail hems, and zero-distraction flatlock seam architecture.",
    img: "/images/gym-tee.jpg",
    fabric: "4-way stretch jersey / Cotton-modal-elastane",
    gsm: "155 – 175 GSM",
    sizes: "XS, S, M, L, XL, XXL",
    fits: "Athletic Fit · Slim Fit · Regular Fit",
    printing: ["Silicone heat-transfer", "Screen printing", "Sublimation"],
    embroidery: ["Tonal micro-embroidery"],
    customization: ["Custom dye colourways", "Reflective branding", "Tear-away or heat-seal neck labels"],
    customizerProductId: "gym-tshirt",
    catalogueId: "gym",
  },
  {
    id: "prod-compression",
    ref: "MAW-CP-502",
    name: "Zoned Base-Layer Compression Wear",
    category: "Compression Wear",
    shortDesc:
      "Second-skin elastane-blended base layers with ergonomic muscle-mapping panels and chafe-free four-needlesix-thread flatlock seams.",
    fullDesc:
      "Worn beneath match kit or in high-intensity conditioning. Engineered with high-recovery elastane interlock that retains compression fit across repeated wash cycles.",
    img: "/images/thermal-training-top.jpg",
    fabric: "High-gauge compression nylon/polyester elastane",
    gsm: "200 – 220 GSM",
    sizes: "XS, S, M, L, XL, XXL",
    fits: "Slim Fit · Athletic Fit",
    printing: ["Stretch heat-transfer", "Sublimation printing"],
    embroidery: ["Jacquard knitted waistband branding"],
    customization: ["Contrast flatlock stitch colour", "Mesh spine ventilation zone", "Custom collar print"],
    customizerProductId: "compression-shirt",
    catalogueId: "training",
  },
  {
    id: "prod-basketball",
    ref: "MAW-BB-601",
    name: "Court Standard Basketball Uniform",
    category: "Basketball Uniforms",
    shortDesc:
      "Wide-shoulder breathable mesh singlet and knee-length court shorts with striped knit trim and full-squad numbering.",
    fullDesc:
      "Available in single-layer pro mesh or reversible double-mesh construction for clubs, colleges, and leagues. Supports full all-over sublimation or traditional tackle-twill appliqué.",
    img: 36633093,
    fabric: "Air-mesh jacquard / Double-knit court mesh",
    gsm: "150 – 170 GSM",
    sizes: "XS, S, M, L, XL, XXL",
    fits: "Athletic Fit · Regular Fit",
    printing: ["Full sublimation", "Screen printing", "Heat-transfer numbers"],
    embroidery: ["Tackle-twill stitched numerals", "Woven jock tag"],
    customization: ["Striped 1x1 rib neck & armhole trim", "Side vent taping", "Reversible home/away option"],
    customizerProductId: "basketball-jersey",
    catalogueId: "uniforms",
  },
  {
    id: "prod-cricket",
    ref: "MAW-CR-602",
    name: "Test & One-Day Cricket Uniform",
    category: "Cricket Uniforms",
    shortDesc:
      "Collared UV-protective cricket match shirt and ergonomic trousers with breathable side mesh gussets.",
    fullDesc:
      "Engineered for all-day comfort in warm conditions. Available in traditional cream/white for red-ball cricket or vibrant sublimated colourways for limited-overs and T20 leagues.",
    img: 37871865,
    fabric: "Interlock UV-wicking polyester + mesh panels",
    gsm: "155 GSM (Shirt) / 210 GSM (Trouser)",
    sizes: "XS, S, M, L, XL, XXL",
    fits: "Regular Fit · Athletic Fit",
    printing: ["Full sublimation", "Heat-transfer sponsor logos"],
    embroidery: ["Club crest chest embroidery", "Cap & collar embroidery"],
    customization: ["Short or long sleeve options", "Contrast piping", "Trouser unfinished or hemmed lengths"],
    customizerProductId: "cricket-uniform",
    catalogueId: "uniforms",
  },
  {
    id: "prod-teamwear",
    ref: "MAW-TW-701",
    name: "Multi-Sport Club Teamwear System",
    category: "Teamwear",
    shortDesc:
      "Coordinated multi-garment squad packages spanning match kits, training layers, travel suits, and staff outerwear.",
    fullDesc:
      "Designed for clubs, schools, federations, and regional distributors managing unified kit identity across age groups and disciplines with dependable repeat-order continuity.",
    img: 6078305,
    fabric: "Cross-programme performance knits & wovens",
    gsm: "135 – 280 GSM",
    sizes: "XS, S, M, L, XL, XXL",
    fits: "Regular Fit · Athletic Fit · Slim Fit",
    printing: ["Sublimation", "Screen printing", "Heat-transfer"],
    embroidery: ["Crest embroidery", "Woven appliqué badges"],
    customization: ["Multi-season continuity", "Individual player kit packs", "Unified club colour bible"],
    customizerProductId: "custom-teamwear",
    catalogueId: "teamwear",
  },
  {
    id: "prod-custom-sportswear",
    ref: "MAW-CS-702",
    name: "Bespoke Private-Label Sportswear",
    category: "Custom Sportswear",
    shortDesc:
      "Built-from-scratch athletic garments developed from your tech packs, custom patterns, and proprietary trim packages.",
    fullDesc:
      "Full OEM and private-label production for international sportswear brands. Includes bespoke pattern grading, custom fabric sourcing, branded hardware, hang tags, and retail-ready packaging.",
    img: 6078309,
    fabric: "Custom-specified performance & lifestyle fabrics",
    gsm: "115 – 320 GSM per tech pack",
    sizes: "XS, S, M, L, XL, XXL",
    fits: "Slim Fit · Regular Fit · Athletic Fit",
    printing: ["Sublimation", "Screen printing", "High-density silicone transfer"],
    embroidery: ["3D embroidery", "Chenille & woven patches"],
    customization: ["Bespoke pattern development", "Woven neck & hem labels", "Custom branded polybags & cartons"],
    customizerProductId: "custom-teamwear",
    catalogueId: "teamwear",
  },
];

export interface CatalogueProduct {
  ref: string;
  name: string;
  desc: string;
  options: string[];
  img: number | string;
  fabric: string;
  gsm: string;
  sizes: string;
  printing: string;
  embroidery: string;
}

export interface Catalogue {
  id: string;
  no: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  code: string;
  cover: number | string;
  coverPos: string;
  tone: string;
  intro: string;
  quote: string;
  editorial: [number | string, number | string];
  products: CatalogueProduct[];
}

const makeCatProd = (
  code: string,
  idx: number,
  name: string,
  desc: string,
  options: string[],
  img: number | string,
  fabric: string,
  gsm = "145 GSM",
  printing = "Sublimation · Screen · Heat-transfer",
  embroidery = "3D Crest · Woven Patch"
): CatalogueProduct => ({
  ref: `MAW-${code}-${100 + idx}`,
  name,
  desc,
  options,
  img,
  fabric,
  gsm,
  sizes: "XS · S · M · L · XL · XXL",
  printing,
  embroidery,
});

export const CATALOGUES: Catalogue[] = [
  {
    id: "matchday",
    no: "01",
    title: "Matchday",
    subtitle: "Football Collection",
    category: "Football",
    year: "2026",
    code: "FB",
    cover: 28996586,
    coverPos: "50% 30%",
    tone: "#6e2a2a",
    intro:
      "Match shirts, shorts and complete kits developed around the demands of ninety minutes: breathable knits, clean seam placement and decoration that stays sharp from the first whistle.",
    quote: "Every stitch placed with the final whistle in mind.",
    editorial: [39423426, 28996586],
    products: [
      makeCatProd(
        "FB",
        1,
        "Pro Match Jersey",
        "Lightweight interlock-knit jersey with laser-cut ventilation zones and flat-lock seams for a close, athletic fit.",
        ["Full sublimation", "Embroidered crest", "Name & number"],
        28996586,
        "Interlock polyester",
        "145 GSM"
      ),
      makeCatProd(
        "FB",
        2,
        "Academy Complete Kit",
        "Coordinated jersey and short set built for club and academy squads, with reinforced collars and colour-fast knit.",
        ["Sublimated sleeves", "Sponsor panel", "Woven label"],
        40016710,
        "Micro-mesh polyester",
        "140 GSM"
      ),
      makeCatProd(
        "FB",
        3,
        "Goalkeeper Pro Jersey",
        "Long-sleeve keeper top with articulated elbows and optional ergonomic protection zones.",
        ["Elbow padding", "Screen-printed number", "Contrast cuffs"],
        33327498,
        "Brushed-back knit",
        "170 GSM"
      ),
      makeCatProd(
        "FB",
        4,
        "Heritage Collar Jersey",
        "A classic collared match silhouette with a knitted rib collar and a refined pique hand-feel.",
        ["Embroidered crest", "Striped collar", "Hang tag"],
        37871865,
        "Structured pique knit",
        "175 GSM"
      ),
      makeCatProd(
        "FB",
        5,
        "Matchday Football Shorts",
        "Ergonomic match shorts with elasticated drawcord waist, mesh gusset and contrast side panels.",
        ["Thigh crest", "Squad number", "Contrast piping"],
        3621184,
        "Micro-interlock knit",
        "150 GSM"
      ),
      makeCatProd(
        "FB",
        6,
        "Pre-Match Warm-Up Jersey",
        "All-over sublimated warm-up shirt engineered for pre-match routines and high-volume squad programmes.",
        ["All-over graphic", "Team crest", "Squad polybags"],
        39423426,
        "Micro-mesh polyester",
        "135 GSM"
      ),
    ],
  },
  {
    id: "training",
    no: "02",
    title: "In Motion",
    subtitle: "Training Wear Collection",
    category: "Training Wear",
    year: "2026",
    code: "TR",
    cover: 8381735,
    coverPos: "40% 40%",
    tone: "#2d3b2e",
    intro:
      "Everyday performance essentials for clubs, academies and athletic brands, from moisture-managing training tees to compression layers designed to be worn hard and re-ordered across seasons.",
    quote: "Built for the sessions nobody sees.",
    editorial: [36541485, 8567597],
    products: [
      makeCatProd(
        "TR",
        1,
        "Dry-Fit Training Shirt",
        "Versatile short-sleeve training shirt with zoned ventilation and a soft moisture-managing hand.",
        ["Chest print", "Sublimated panels", "Neck label"],
        8381735,
        "Micro-mesh polyester",
        "140 GSM"
      ),
      makeCatProd(
        "TR",
        2,
        "Compression Base Layer",
        "Close-fitting 4-way stretch base layer with flatlock seams to eliminate chafing under match kit.",
        ["Sleeve print", "Heat-transfer logo", "Thumb loops"],
        36541485,
        "Compression elastane knit",
        "210 GSM"
      ),
      makeCatProd(
        "TR",
        3,
        "Woven Training Short",
        "Lightweight 4-way stretch woven short with zip pockets and an internal drawcord waistband.",
        ["Leg print", "Zip pocket", "Waistband branding"],
        3621184,
        "4-way stretch woven",
        "130 GSM"
      ),
      makeCatProd(
        "TR",
        4,
        "Quarter-Zip Training Top",
        "Mid-layer drill top with stand collar, reverse-coil zip and articulated raglan sleeves.",
        ["Chest embroidery", "Contrast zip", "Cuff thumbholes"],
        5310907,
        "Brushed interlock knit",
        "220 GSM"
      ),
      makeCatProd(
        "TR",
        5,
        "Thermal Winter Base Layer",
        "Brushed-interior thermal top engineered for cold-weather pitch and outdoor conditioning sessions.",
        ["Heat-applied logo", "Colour-matched cuffs", "Hang tag"],
        8692132,
        "Thermal brushed knit",
        "230 GSM"
      ),
      makeCatProd(
        "TR",
        6,
        "Squad Mesh Training Bib",
        "High-visibility open-mesh bibs for squad drills, with double-sided numbering and reinforced binding.",
        ["Number print", "Contrast binding", "Squad sets"],
        8567597,
        "Open air-mesh",
        "115 GSM"
      ),
    ],
  },
  {
    id: "warmup",
    no: "03",
    title: "Walkout",
    subtitle: "Tracksuit Collection",
    category: "Tracksuits",
    year: "2026",
    code: "TS",
    cover: 37124607,
    coverPos: "50% 20%",
    tone: "#23323f",
    intro:
      "Tracksuits, hoodies and sideline outerwear for the tunnel, the touchline and team travel. Structured shoulders, considered trims and a finish built for club presentation.",
    quote: "The first impression happens before kick-off.",
    editorial: [37124611, 37124600],
    products: [
      makeCatProd(
        "TS",
        1,
        "Squad Travel Tracksuit",
        "Full-zip presentation jacket and tapered pant in a smooth, wrinkle-resistant tricot knit.",
        ["Embroidered crest", "Contrast piping", "Custom zip pulls"],
        37124607,
        "Double-knit tricot",
        "245 GSM"
      ),
      makeCatProd(
        "TS",
        2,
        "Walkout Anthem Jacket",
        "Stand-collar stadium anthem jacket with a structured silhouette and ribbed cuffs.",
        ["Chest embroidery", "Back wordmark", "Woven neck label"],
        37124611,
        "Double-knit polyester",
        "260 GSM"
      ),
      makeCatProd(
        "TS",
        3,
        "Tapered Zip-Ankle Pant",
        "Slim-tapered track pant with zipped ankle gussets and secure welt zip pockets.",
        ["Side stripe", "Thigh crest", "Zip pockets"],
        37124600,
        "Tricot performance knit",
        "240 GSM"
      ),
      makeCatProd(
        "TS",
        4,
        "Heavyweight Sideline Hoodie",
        "Soft brushed-back fleece hoodie for cooler training days, travel and sideline wear.",
        ["3D embroidery", "Screen-printed back", "Contrast hood lining"],
        5604029,
        "Brushed performance fleece",
        "300 GSM"
      ),
      makeCatProd(
        "TS",
        5,
        "Coaching Staff Presentation Suit",
        "All-weather coaching suit with tonal branding, articulated knees and storm-flap zip.",
        ["Tonal embroidery", "Initials box", "Custom labels"],
        37124604,
        "Double-knit / Ripstop",
        "250 GSM"
      ),
      makeCatProd(
        "TS",
        6,
        "All-Weather Ripstop Shell",
        "Water-repellent windbreaker shell with mesh lining, hood adjusters and taped critical seams.",
        ["Reflective print", "Chest badge", "Storm cuffs"],
        37124606,
        "Ripstop woven shell",
        "125 GSM"
      ),
    ],
  },
  {
    id: "uniforms",
    no: "04",
    title: "Court Standard",
    subtitle: "Basketball Collection",
    category: "Basketball",
    year: "2026",
    code: "BB",
    cover: 36633093,
    coverPos: "50% 35%",
    tone: "#1f3550",
    intro:
      "Court-ready basketball jerseys, shorts, reversible sets and shooting shirts engineered for clubs, leagues and federations, with crisp numbering and striped rib trims.",
    quote: "Built for pace from baseline to baseline.",
    editorial: [8972151, 6078305],
    products: [
      makeCatProd(
        "BB",
        1,
        "Pro Court Basketball Jersey",
        "Wide-shoulder breathable mesh singlet with striped 1x1 rib neck and armhole binding.",
        ["Full sublimation", "Tackle-twill numbers", "Woven jock tag"],
        36633093,
        "Air-mesh jacquard",
        "160 GSM"
      ),
      makeCatProd(
        "BB",
        2,
        "Court Standard Basketball Shorts",
        "Knee-length court shorts with wide ribbed drawcord waistband, side vents and contrast taping.",
        ["Sublimated side panels", "Embroidered logo", "Vented hem"],
        6078305,
        "Double-knit court mesh",
        "165 GSM"
      ),
      makeCatProd(
        "BB",
        3,
        "Reversible Practice & League Set",
        "Two-in-one double-layer mesh jersey and short set sublimated on both faces for home and away play.",
        ["Reversible sublimation", "Numbers both sides", "Lightweight mesh"],
        8972151,
        "Dual-layer micro-mesh",
        "140 GSM x 2"
      ),
      makeCatProd(
        "BB",
        4,
        "Pre-Game Shooting Shirt",
        "Short-sleeve warm-up shooting shirt with snap-button side vents and raglan shoulder panels.",
        ["Chest wordmark", "Back player name", "Snap side vents"],
        33327498,
        "Interlock performance knit",
        "150 GSM"
      ),
      makeCatProd(
        "BB",
        5,
        "Tear-Away Warm-Up Pant",
        "Full side-snap warm-up pant allowing players to transition from bench to court in seconds.",
        ["Full snap side seams", "Elastic cuffs", "Embroidered crest"],
        37124600,
        "Brushed tricot knit",
        "245 GSM"
      ),
      makeCatProd(
        "BB",
        6,
        "Courtside Bench Hoodie",
        "Relaxed athletic-cut fleece hoodie with drop shoulders for warm-ups and travel.",
        ["Appliqué chest lettering", "Sleeve badge", "Kangaroo pocket"],
        9517929,
        "Brushed cotton-poly fleece",
        "295 GSM"
      ),
    ],
  },
  {
    id: "gym",
    no: "05",
    title: "Studio",
    subtitle: "Gym and Fitness Collection",
    category: "Gym & Fitness",
    year: "2026",
    code: "GY",
    cover: 8381735,
    coverPos: "50% 25%",
    tone: "#4a3a52",
    intro:
      "Gym, conditioning and studio apparel with a refined matte hand-feel, patterned for dynamic movement, with private-label branding options for fitness labels and activewear ranges.",
    quote: "Made to move the way you do.",
    editorial: [36541485, 8567597],
    products: [
      makeCatProd(
        "GY",
        1,
        "Sculpted High-Rise Legging",
        "Contoured high-rise legging with supportive double-layer waistband and chafe-free flatlock seams.",
        ["Silicone logo", "Gusset panel", "Custom colourways"],
        "/images/gym-leggings.jpg",
        "Compression nylon-elastane",
        "215 GSM"
      ),
      makeCatProd(
        "GY",
        2,
        "Athletic Drop-Hem Gym Tee",
        "Tapered chest and shoulder fit with a curved drop-tail hem for strength and conditioning wear.",
        ["Screen print", "Heat-transfer mark", "Printed neck label"],
        "/images/gym-tee.jpg",
        "Cotton-poly stretch jersey",
        "170 GSM"
      ),
      makeCatProd(
        "GY",
        3,
        "Supportive Studio Sports Bra",
        "Medium-to-high impact racerback sports bra with removable cup pockets and encased elastic underband.",
        ["Heat-transfer logo", "Keyhole back", "Custom trims"],
        "/images/sports-bra-flatlay.jpg",
        "Brushed compression interlock",
        "220 GSM"
      ),
      makeCatProd(
        "GY",
        4,
        "2-in-1 Conditioning Short",
        "Featherweight stretch outer short paired with an integrated compression liner short.",
        ["Reflective print", "Liner phone pocket", "Laser perforations"],
        "/images/conditioning-shorts.jpg",
        "4-way stretch woven + jersey",
        "130 GSM"
      ),
      makeCatProd(
        "GY",
        5,
        "Full-Zip Studio Hoodie",
        "Mid-weight tailored hoodie with contoured side seams for warm-ups and studio-to-street programmes.",
        ["Embroidered chest", "Custom zip pull", "Thumbholes"],
        "/images/studio-hoodie.jpg",
        "Brushed performance fleece",
        "285 GSM"
      ),
      makeCatProd(
        "GY",
        6,
        "Performance Training Tank",
        "Low-armhole conditioning tank with bonded hems and breathable micro-perforated back panel.",
        ["Large chest print", "Contrast binding", "Woven hem label"],
        12097160,
        "Micro-mesh stretch jersey",
        "145 GSM"
      ),
    ],
  },
  {
    id: "teamwear",
    no: "06",
    title: "Atelier",
    subtitle: "Custom Teamwear Collection",
    category: "Custom Teamwear",
    year: "2026",
    code: "CT",
    cover: 6078309,
    coverPos: "50% 30%",
    tone: "#3e3a30",
    intro:
      "Fully bespoke teamwear and multi-sport programmes. From first sketch to boxed delivery, each collection is developed around a club or brand's identity, colours and artwork.",
    quote: "Your identity, cut to size.",
    editorial: [9517929, 6078305],
    products: [
      makeCatProd(
        "CT",
        1,
        "Bespoke Club Kit Programme",
        "Coordinated home, away and third kit programmes developed from custom club artwork.",
        ["Bespoke artwork", "Fabric selection", "Full branding suite"],
        6078309,
        "Interlock & jacquard knits",
        "145 – 160 GSM"
      ),
      makeCatProd(
        "CT",
        2,
        "Club & Supporter Pique Polo",
        "Tailored pique polo for management, travelling squads and official club merchandise.",
        ["Embroidered crest", "Tipped rib collar", "Woven label"],
        9517929,
        "Structured pique polyester",
        "190 GSM"
      ),
      makeCatProd(
        "CT",
        3,
        "Pro Cricket Match Uniform",
        "Collared cricket shirt and tailored match trousers in white or full-sublimation league colours.",
        ["Sublimated panels", "Embroidered crest", "Mesh venting"],
        37871865,
        "UV-wicking interlock knit",
        "155 GSM"
      ),
      makeCatProd(
        "CT",
        4,
        "Heritage Crewneck Sweatshirt",
        "Heavyweight crew sweatshirt with ribbed V-insert, embroidered badge and custom neck tape.",
        ["3D chest embroidery", "Woven hem tag", "Ribbed trims"],
        274577,
        "Brushed cotton-poly fleece",
        "290 GSM"
      ),
      makeCatProd(
        "CT",
        5,
        "Squad Travel Bundle",
        "Coordinated player pack: polo, tracksuit, training tee and hoodie, individually sized and packed.",
        ["Player-numbered packs", "Initials printing", "Custom cartons"],
        8972151,
        "Coordinated multi-fabric",
        "140 – 290 GSM"
      ),
      makeCatProd(
        "CT",
        6,
        "Sideline Insulated Gilet",
        "Baffled insulated bodywarmer for coaching staff and match officials with chest and back branding.",
        ["Embroidered mark", "Back wordmark", "Custom zip pull"],
        33327498,
        "Quilted ripstop shell",
        "180 GSM fill"
      ),
    ],
  },
];

export const CATALOGUE_TOC = [
  { title: "Front cover", page: 0 },
  { title: "Welcome", page: 1 },
  { title: "Contents", page: 2 },
  { title: "The collection", page: 3 },
  { title: "Collection I", page: 4 },
  { title: "Collection II", page: 5 },
  { title: "Collection III", page: 7 },
  { title: "Customisation options", page: 8 },
  { title: "Specifications & ordering", page: 9 },
  { title: "Contact & enquiries", page: 10 },
];

export interface CustomizerProduct {
  id: string;
  name: string;
  category: string;
  group: "Match & Team" | "Training & Outer" | "Gym & Compression";
  defaultFabric: string;
  supportedFabrics: string[];
  measurements: Record<string, { primary: string; secondary: string }>;
}

export const CUSTOMIZER_PRODUCTS: CustomizerProduct[] = [
  {
    id: "football-jersey",
    name: "Football Jerseys",
    category: "Football Jerseys",
    group: "Match & Team",
    defaultFabric: "poly-performance",
    supportedFabrics: ["poly-performance", "mesh", "interlock"],
    measurements: {
      XS: { primary: "Chest 46 cm", secondary: "Length 68 cm" },
      S: { primary: "Chest 49 cm", secondary: "Length 70 cm" },
      M: { primary: "Chest 52 cm", secondary: "Length 73 cm" },
      L: { primary: "Chest 55 cm", secondary: "Length 75 cm" },
      XL: { primary: "Chest 58 cm", secondary: "Length 78 cm" },
      XXL: { primary: "Chest 62 cm", secondary: "Length 81 cm" },
    },
  },
  {
    id: "football-shorts",
    name: "Football Shorts",
    category: "Football Shorts",
    group: "Match & Team",
    defaultFabric: "poly-performance",
    supportedFabrics: ["poly-performance", "mesh", "interlock"],
    measurements: {
      XS: { primary: "Waist 34 cm", secondary: "Outseam 44 cm" },
      S: { primary: "Waist 37 cm", secondary: "Outseam 46 cm" },
      M: { primary: "Waist 40 cm", secondary: "Outseam 48 cm" },
      L: { primary: "Waist 43 cm", secondary: "Outseam 50 cm" },
      XL: { primary: "Waist 46 cm", secondary: "Outseam 52 cm" },
      XXL: { primary: "Waist 50 cm", secondary: "Outseam 54 cm" },
    },
  },
  {
    id: "complete-kit",
    name: "Complete Football Kits",
    category: "Complete Football Kits",
    group: "Match & Team",
    defaultFabric: "poly-performance",
    supportedFabrics: ["poly-performance", "mesh", "interlock"],
    measurements: {
      XS: { primary: "Chest 46 / Waist 34 cm", secondary: "Full Kit Set" },
      S: { primary: "Chest 49 / Waist 37 cm", secondary: "Full Kit Set" },
      M: { primary: "Chest 52 / Waist 40 cm", secondary: "Full Kit Set" },
      L: { primary: "Chest 55 / Waist 43 cm", secondary: "Full Kit Set" },
      XL: { primary: "Chest 58 / Waist 46 cm", secondary: "Full Kit Set" },
      XXL: { primary: "Chest 62 / Waist 50 cm", secondary: "Full Kit Set" },
    },
  },
  {
    id: "basketball-jersey",
    name: "Basketball Jerseys",
    category: "Basketball Uniforms",
    group: "Match & Team",
    defaultFabric: "mesh",
    supportedFabrics: ["mesh", "poly-performance", "interlock"],
    measurements: {
      XS: { primary: "Chest 48 cm", secondary: "Length 72 cm" },
      S: { primary: "Chest 51 cm", secondary: "Length 75 cm" },
      M: { primary: "Chest 54 cm", secondary: "Length 78 cm" },
      L: { primary: "Chest 58 cm", secondary: "Length 81 cm" },
      XL: { primary: "Chest 62 cm", secondary: "Length 84 cm" },
      XXL: { primary: "Chest 66 cm", secondary: "Length 87 cm" },
    },
  },
  {
    id: "basketball-shorts",
    name: "Basketball Shorts",
    category: "Basketball Uniforms",
    group: "Match & Team",
    defaultFabric: "mesh",
    supportedFabrics: ["mesh", "poly-performance", "interlock"],
    measurements: {
      XS: { primary: "Waist 35 cm", secondary: "Outseam 50 cm" },
      S: { primary: "Waist 38 cm", secondary: "Outseam 52 cm" },
      M: { primary: "Waist 41 cm", secondary: "Outseam 54 cm" },
      L: { primary: "Waist 44 cm", secondary: "Outseam 56 cm" },
      XL: { primary: "Waist 48 cm", secondary: "Outseam 58 cm" },
      XXL: { primary: "Waist 52 cm", secondary: "Outseam 60 cm" },
    },
  },
  {
    id: "cricket-uniform",
    name: "Cricket Uniforms",
    category: "Cricket Uniforms",
    group: "Match & Team",
    defaultFabric: "interlock",
    supportedFabrics: ["interlock", "poly-performance", "mesh"],
    measurements: {
      XS: { primary: "Chest 47 cm", secondary: "Inseam 76 cm" },
      S: { primary: "Chest 50 cm", secondary: "Inseam 78 cm" },
      M: { primary: "Chest 53 cm", secondary: "Inseam 80 cm" },
      L: { primary: "Chest 56 cm", secondary: "Inseam 82 cm" },
      XL: { primary: "Chest 60 cm", secondary: "Inseam 84 cm" },
      XXL: { primary: "Chest 64 cm", secondary: "Inseam 86 cm" },
    },
  },
  {
    id: "custom-teamwear",
    name: "Custom Teamwear",
    category: "Teamwear",
    group: "Match & Team",
    defaultFabric: "interlock",
    supportedFabrics: ["interlock", "poly-performance", "mesh", "cotton", "fleece"],
    measurements: {
      XS: { primary: "Chest 47 cm", secondary: "Length 69 cm" },
      S: { primary: "Chest 50 cm", secondary: "Length 71 cm" },
      M: { primary: "Chest 53 cm", secondary: "Length 74 cm" },
      L: { primary: "Chest 56 cm", secondary: "Length 76 cm" },
      XL: { primary: "Chest 60 cm", secondary: "Length 79 cm" },
      XXL: { primary: "Chest 64 cm", secondary: "Length 82 cm" },
    },
  },
  {
    id: "tracksuit",
    name: "Tracksuits",
    category: "Tracksuits",
    group: "Training & Outer",
    defaultFabric: "interlock",
    supportedFabrics: ["interlock", "poly-performance", "fleece"],
    measurements: {
      XS: { primary: "Chest 50 cm", secondary: "Length 66 cm" },
      S: { primary: "Chest 53 cm", secondary: "Length 69 cm" },
      M: { primary: "Chest 56 cm", secondary: "Length 72 cm" },
      L: { primary: "Chest 59 cm", secondary: "Length 74 cm" },
      XL: { primary: "Chest 63 cm", secondary: "Length 77 cm" },
      XXL: { primary: "Chest 67 cm", secondary: "Length 80 cm" },
    },
  },
  {
    id: "training-shirt",
    name: "Training Shirts",
    category: "Training Wear",
    group: "Training & Outer",
    defaultFabric: "poly-performance",
    supportedFabrics: ["poly-performance", "mesh", "interlock", "compression"],
    measurements: {
      XS: { primary: "Chest 46 cm", secondary: "Length 68 cm" },
      S: { primary: "Chest 49 cm", secondary: "Length 70 cm" },
      M: { primary: "Chest 52 cm", secondary: "Length 72 cm" },
      L: { primary: "Chest 55 cm", secondary: "Length 75 cm" },
      XL: { primary: "Chest 58 cm", secondary: "Length 77 cm" },
      XXL: { primary: "Chest 62 cm", secondary: "Length 80 cm" },
    },
  },
  {
    id: "polo-shirt",
    name: "Polo Shirts",
    category: "Polo Shirts",
    group: "Training & Outer",
    defaultFabric: "cotton",
    supportedFabrics: ["cotton", "poly-performance", "interlock"],
    measurements: {
      XS: { primary: "Chest 48 cm", secondary: "Length 69 cm" },
      S: { primary: "Chest 51 cm", secondary: "Length 71 cm" },
      M: { primary: "Chest 54 cm", secondary: "Length 74 cm" },
      L: { primary: "Chest 57 cm", secondary: "Length 76 cm" },
      XL: { primary: "Chest 61 cm", secondary: "Length 79 cm" },
      XXL: { primary: "Chest 65 cm", secondary: "Length 81 cm" },
    },
  },
  {
    id: "hoodie",
    name: "Hoodies",
    category: "Hoodies",
    group: "Training & Outer",
    defaultFabric: "fleece",
    supportedFabrics: ["fleece", "cotton", "interlock"],
    measurements: {
      XS: { primary: "Chest 52 cm", secondary: "Length 67 cm" },
      S: { primary: "Chest 55 cm", secondary: "Length 70 cm" },
      M: { primary: "Chest 58 cm", secondary: "Length 73 cm" },
      L: { primary: "Chest 61 cm", secondary: "Length 76 cm" },
      XL: { primary: "Chest 65 cm", secondary: "Length 79 cm" },
      XXL: { primary: "Chest 69 cm", secondary: "Length 82 cm" },
    },
  },
  {
    id: "sweatshirt",
    name: "Sweatshirts",
    category: "Sweatshirts",
    group: "Training & Outer",
    defaultFabric: "fleece",
    supportedFabrics: ["fleece", "cotton", "interlock"],
    measurements: {
      XS: { primary: "Chest 51 cm", secondary: "Length 66 cm" },
      S: { primary: "Chest 54 cm", secondary: "Length 69 cm" },
      M: { primary: "Chest 57 cm", secondary: "Length 72 cm" },
      L: { primary: "Chest 60 cm", secondary: "Length 75 cm" },
      XL: { primary: "Chest 64 cm", secondary: "Length 78 cm" },
      XXL: { primary: "Chest 68 cm", secondary: "Length 81 cm" },
    },
  },
  {
    id: "gym-tshirt",
    name: "Gym T-Shirts",
    category: "Gym Apparel",
    group: "Gym & Compression",
    defaultFabric: "cotton",
    supportedFabrics: ["cotton", "poly-performance", "mesh", "compression"],
    measurements: {
      XS: { primary: "Chest 46 cm", secondary: "Length 69 cm" },
      S: { primary: "Chest 49 cm", secondary: "Length 71 cm" },
      M: { primary: "Chest 52 cm", secondary: "Length 74 cm" },
      L: { primary: "Chest 55 cm", secondary: "Length 76 cm" },
      XL: { primary: "Chest 59 cm", secondary: "Length 79 cm" },
      XXL: { primary: "Chest 63 cm", secondary: "Length 81 cm" },
    },
  },
  {
    id: "compression-shirt",
    name: "Compression Shirts",
    category: "Compression Wear",
    group: "Gym & Compression",
    defaultFabric: "compression",
    supportedFabrics: ["compression", "poly-performance", "mesh"],
    measurements: {
      XS: { primary: "Chest 41 cm", secondary: "Length 64 cm" },
      S: { primary: "Chest 44 cm", secondary: "Length 66 cm" },
      M: { primary: "Chest 47 cm", secondary: "Length 69 cm" },
      L: { primary: "Chest 50 cm", secondary: "Length 71 cm" },
      XL: { primary: "Chest 53 cm", secondary: "Length 74 cm" },
      XXL: { primary: "Chest 57 cm", secondary: "Length 76 cm" },
    },
  },
  {
    id: "leggings",
    name: "Leggings",
    category: "Gym Apparel",
    group: "Gym & Compression",
    defaultFabric: "compression",
    supportedFabrics: ["compression", "poly-performance", "interlock"],
    measurements: {
      XS: { primary: "Waist 30 cm", secondary: "Inseam 66 cm" },
      S: { primary: "Waist 32 cm", secondary: "Inseam 68 cm" },
      M: { primary: "Waist 35 cm", secondary: "Inseam 70 cm" },
      L: { primary: "Waist 38 cm", secondary: "Inseam 71 cm" },
      XL: { primary: "Waist 41 cm", secondary: "Inseam 72 cm" },
      XXL: { primary: "Waist 45 cm", secondary: "Inseam 73 cm" },
    },
  },
  {
    id: "sports-bra",
    name: "Sports Bras",
    category: "Gym Apparel",
    group: "Gym & Compression",
    defaultFabric: "compression",
    supportedFabrics: ["compression", "poly-performance", "mesh"],
    measurements: {
      XS: { primary: "Bust 33 cm", secondary: "Underband 28 cm" },
      S: { primary: "Bust 35 cm", secondary: "Underband 30 cm" },
      M: { primary: "Bust 38 cm", secondary: "Underband 33 cm" },
      L: { primary: "Bust 41 cm", secondary: "Underband 36 cm" },
      XL: { primary: "Bust 44 cm", secondary: "Underband 39 cm" },
      XXL: { primary: "Bust 48 cm", secondary: "Underband 43 cm" },
    },
  },
];

export interface FabricSpec {
  id: string;
  name: string;
  gsm: string;
  composition: string;
  note: string;
}

export const FABRICS: Record<string, FabricSpec> = {
  "poly-performance": {
    id: "poly-performance",
    name: "Polyester performance fabric",
    gsm: "145 GSM",
    composition: "100% High-Filament Micro-Polyester",
    note: "Moisture-wicking knit with rapid capillary drying and crisp sublimation colour definition.",
  },
  mesh: {
    id: "mesh",
    name: "Mesh fabric",
    gsm: "135 GSM",
    composition: "100% Hexagonal Air-Mesh Polyester",
    note: "Open micro-perforated jacquard structure engineered for maximum airflow in high-heat play.",
  },
  interlock: {
    id: "interlock",
    name: "Interlock fabric",
    gsm: "155 GSM",
    composition: "100% Double-Knit Smooth Interlock",
    note: "Dense, snag-resistant double-knit construction with identical smooth face and reverse.",
  },
  cotton: {
    id: "cotton",
    name: "Cotton",
    gsm: "185 GSM",
    composition: "65% Combed Ring-Spun Cotton / 35% Polyester",
    note: "Natural soft-hand combed cotton blended with polyester core stability for polos and gym tees.",
  },
  fleece: {
    id: "fleece",
    name: "Fleece",
    gsm: "295 GSM",
    composition: "80% Cotton / 20% Brushed Technical Polyester",
    note: "Lofted thermal brushed interior with an anti-pill face for hoodies, sweatshirts, and travel wear.",
  },
  compression: {
    id: "compression",
    name: "Compression fabric",
    gsm: "215 GSM",
    composition: "78% Nylon-Polyester / 22% High-Recovery Elastane",
    note: "4-way articulated stretch interlock offering muscle-hugging support and zero-sheer coverage.",
  },
};

export const PRIMARY_COLOURS = [
  { name: "Cobalt Blue", hex: "#3153ce" },
  { name: "Midnight Navy", hex: "#17264f" },
  { name: "Noir Black", hex: "#111318" },
  { name: "Cool Silver", hex: "#b7c1cc" },
  { name: "Warm Bone", hex: "#ece7dc" },
  { name: "Graphite Slate", hex: "#323438" },
  { name: "Club Crimson", hex: "#8e2226" },
  { name: "Racing Forest", hex: "#1f3d2b" },
  { name: "Athletic Gold", hex: "#c28629" },
  { name: "Deep Claret", hex: "#4d233c" },
];

export const ACCENT_COLOURS = [
  { name: "Cool Silver", hex: "#b7c1cc" },
  { name: "Crisp Ivory", hex: "#f4f1ea" },
  { name: "Cobalt Blue", hex: "#3153ce" },
  { name: "Noir Black", hex: "#111318" },
  { name: "Midnight Navy", hex: "#17264f" },
  { name: "Antique Brass", hex: "#c2ae82" },
  { name: "Signal Crimson", hex: "#cf3833" },
  { name: "Emerald Green", hex: "#2d7a4d" },
];

export const PATTERNS = [
  { id: "solid", name: "Solid colours", method: "Piece-dyed / Solid" },
  { id: "stripes", name: "Stripes", method: "Vertical & Speed Stripes" },
  { id: "geometric", name: "Geometric patterns", method: "Chevron Diamond Lattice" },
  { id: "sublimation", name: "Sublimation patterns", method: "All-Over Tonal Wave" },
  { id: "custom", name: "Custom design patterns", method: "Bespoke Diagonal Sash & Crest Grid" },
];

export const FITS = [
  {
    id: "regular",
    name: "Regular fit",
    sub: "Standard squad cut",
    taper: 1,
    desc: "Balanced athletic proportions across chest, shoulders and waist for full squad sizing.",
  },
  {
    id: "slim",
    name: "Slim fit",
    sub: "Close contoured cut",
    taper: 0.93,
    desc: "Tailored closer through the torso and sleeves to minimise excess fabric in match play.",
  },
  {
    id: "athletic",
    name: "Athletic fit",
    sub: "Ergonomic performance cut",
    taper: 0.97,
    desc: "Broadened shoulder room with an articulated taper through the mid-section for dynamic mobility.",
  },
];

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL"] as const;

export const TYPOGRAPHY_STYLES = [
  { id: "block", name: "Athletic Block", family: "Impact, 'Arial Black', sans-serif" },
  { id: "display", name: "Editorial Serif", family: "'Playfair Display', Georgia, serif" },
  { id: "mono", name: "Technical Mono", family: "'IBM Plex Mono', ui-monospace, monospace" },
  { id: "sans", name: "Modern Sans", family: "Manrope, ui-sans-serif, system-ui, sans-serif" },
];

export const CREST_PRESETS = [
  { id: "shield", name: "Club Shield FC" },
  { id: "wing", name: "Athletics Wing" },
  { id: "crown", name: "Star Emblem" },
  { id: "none", name: "No Crest" },
];

export const DECORATION_METHODS = [
  {
    id: "sublimation",
    name: "Sublimation printing",
    note: "Dyed directly into the yarn fibres — zero added weight and permanent breathability.",
  },
  {
    id: "embroidery",
    name: "Embroidery",
    note: "Dimensional 3D satin stitch with high-sheen thread and reinforced backing.",
  },
  {
    id: "screen",
    name: "Screen printing",
    note: "High-opacity soft-hand plastisol or water-based ink for sharp team graphics.",
  },
  {
    id: "heat-transfer",
    name: "Heat-transfer printing",
    note: "Precision-cut elastomer and silicone transfers for crisp numerals and crests.",
  },
];

export const LOGO_PLACEMENTS = [
  { id: "front-left", name: "Front Chest (Left)", zone: "Front chest", x: 248, y: 146, viewAngle: 0 },
  { id: "front-centre", name: "Front Chest (Centre)", zone: "Front chest", x: 200, y: 154, viewAngle: 0 },
  { id: "front-right", name: "Front Chest (Right)", zone: "Front chest", x: 152, y: 146, viewAngle: 0 },
  { id: "back-upper", name: "Back (Upper Neck)", zone: "Back", x: 200, y: 96, viewAngle: 180 },
  { id: "sleeve-left", name: "Sleeves (Left)", zone: "Sleeves", x: 332, y: 118, viewAngle: 0 },
  { id: "shorts-thigh", name: "Shorts (Left Thigh)", zone: "Shorts", x: 256, y: 312, viewAngle: 0 },
];

export const NUMBER_PLACEMENTS = [
  { id: "back", name: "Back" },
  { id: "front", name: "Front chest" },
  { id: "shorts", name: "Shorts" },
  { id: "both", name: "Front, Back & Shorts" },
  { id: "none", name: "No Number" },
];

export const CAPABILITIES = [
  {
    title: "Custom sportswear manufacturing",
    main: PEXELS.designStudio,
    detail: PEXELS.designSketch,
    text: "Bespoke athletic garments engineered from your sketches, tech packs or reference samples — patterned, graded across full squad sizes and constructed to specification.",
  },
  {
    title: "Private-label production",
    main: PEXELS.fabricRolls,
    detail: PEXELS.fabricTextures,
    text: "Your brand identity integrated into every seam. Custom woven neck labels, heat-seal size prints, branded zip pullers, swing tags and retail-ready presentation.",
  },
  {
    title: "Sublimation printing",
    main: PEXELS.fabricSwatches,
    detail: PEXELS.stripedFabric,
    text: "Edge-to-edge digital dye sublimation for jerseys, kits and teamwear — delivering permanent, breathable colour gradients, intricate club patterns and sponsor marks.",
  },
  {
    title: "Embroidery",
    main: PEXELS.embroideryMachine,
    detail: PEXELS.threads,
    text: "Multi-head precision embroidery for club crests, 3D satin wordmarks, woven appliqué patches and merrow-edged badges colour-matched to your thread chart.",
  },
  {
    title: "Screen printing",
    main: PEXELS.screenPrint,
    detail: PEXELS.printMachine,
    text: "High-opacity plastisol, water-based and puff screen printing for bold chest graphics, hoodies, training wear and high-volume repeat programmes.",
  },
  {
    title: "Heat-transfer printing",
    main: PEXELS.screenPrintTwo,
    detail: PEXELS.needleMacro,
    text: "Raised silicone, matte elastomer, reflective and stretch vinyl heat transfers engineered to move with technical compression and performance fabrics.",
  },
  {
    title: "Cut-and-sew production",
    main: PEXELS.sewingFloor,
    detail: PEXELS.sewingRows,
    text: "Precision CAD pattern cutting and multi-panel assembly utilizing four-needle flatlock, overlock, coverstitch and reinforced bar-tack construction.",
  },
  {
    title: "Custom labeling",
    main: PEXELS.sewingHands,
    detail: PEXELS.threads,
    text: "High-density damask woven labels, tear-away care labels, internal neck taping, silicone hem badges and serialized hologram authenticity tags.",
  },
  {
    title: "Packaging",
    main: PEXELS.packing,
    detail: PEXELS.boxes,
    text: "Frosted zip-lock polybags, biodegradable garment bags, player-sorted squad bundles and export-grade barcoded master cartons prepared for international freight.",
  },
];

export const STATS_COUNTERS = [
  { value: 6, suffix: "", label: "Hardcover Digital Catalogues" },
  { value: 16, suffix: "", label: "Configurable Garment Silhouettes" },
  { value: 9, suffix: "", label: "In-House Production Disciplines" },
  { value: 6, suffix: "", label: "Stage Quality Control Workflow" },
];

export const WORKFLOW_STAGES = [
  { name: "Design consultation", share: 10 },
  { name: "Material selection", share: 15 },
  { name: "Sampling", share: 20 },
  { name: "Production", share: 35 },
  { name: "Quality inspection", share: 10 },
  { name: "Packing & dispatch", share: 10 },
];

export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const MONTHLY_INDEX = [48, 52, 56, 63, 68, 65, 74, 81, 79, 88, 95, 100];

export const PROGRAMME_MIX = [
  { label: "Custom sublimation & teamwear programmes", v: 76 },
  { label: "Private-label OEM & cut-and-sew ranges", v: 64 },
  { label: "Multi-discipline decoration (embroidery & transfer)", v: 88 },
  { label: "Multi-season continuity & repeat squad programmes", v: 70 },
];

export const CHART_PALETTE = [
  "#b3a077",
  "#8f8a7c",
  "#d9ceb0",
  "#6e6a5e",
  "#c9bd98",
  "#a39b86",
];

export const PROCESS_STAGES = [
  {
    t: "Design Consultation",
    d: "We review your tech packs, CAD artwork or reference garments to establish the exact specification: silhouette, grading, fabrics, decoration methods and trim schedule.",
    img: PEXELS.designSketch,
  },
  {
    t: "Material Selection",
    d: "Performance knits, wovens, GSM weights, rib trims and thread colours are selected and matched to the functional requirements of your sport and climate.",
    img: PEXELS.fabricSwatches,
  },
  {
    t: "Sampling",
    d: "Pre-production prototype samples and print/embroidery strike-offs are produced so your buying team can verify fit, construction and colour accuracy before bulk.",
    img: PEXELS.sewingMachine,
  },
  {
    t: "Production",
    d: "Approved styles move into automated pattern cutting, sublimation, embroidery, screen printing and dedicated sewing lines with inline stage checks.",
    img: PEXELS.sewingFloor,
  },
  {
    t: "Quality Inspection",
    d: "Every finished garment is inspected against the signed-off sample for seam tension, measurement tolerances, print registration and trim finishing.",
    img: PEXELS.sewingHands,
  },
  {
    t: "Packaging and Dispatch",
    d: "Garments are steamed, tagged, folded into branded polybags and packed into export cartons with full packing lists for international air or sea dispatch.",
    img: PEXELS.packing,
  },
];

export const QUALITY_DETAILS = [
  {
    n: "01",
    t: "Stitching",
    d: "Four-needle flatlock, overlock and coverstitch seams calibrated per fabric weight, with stitch density and thread tension verified along the line.",
    img: PEXELS.needleMacro,
    cls: "md:col-span-7 md:row-span-2 aspect-[4/5] md:aspect-auto",
  },
  {
    n: "02",
    t: "Fabric texture",
    d: "Hand-feel, 4-way recovery, breathability and GSM consistency checked across every incoming fabric batch.",
    img: PEXELS.stripedFabric,
    cls: "md:col-span-5 aspect-[4/3]",
  },
  {
    n: "03",
    t: "Embroidery",
    d: "High-stitch-count satin crests and appliqué badges inspected for clean backing, sharp edge definition and zero puckering.",
    img: PEXELS.threads,
    cls: "md:col-span-5 aspect-[4/3]",
  },
  {
    n: "04",
    t: "Sublimation printing",
    d: "Deep dye penetration, sharp vector lines and consistent colour profiles maintained across multi-panel garments.",
    img: PEXELS.fabricSwatches,
    cls: "md:col-span-4 aspect-[4/3]",
  },
  {
    n: "05",
    t: "Garment construction",
    d: "Ergonomic raglan Gussets, reinforced collar taping, bar-tacked stress points and articulated paneling built for athletic impact.",
    img: PEXELS.sewingMachine,
    cls: "md:col-span-4 aspect-[4/3]",
  },
  {
    n: "06",
    t: "Finishing",
    d: "Precision rib collars, custom zip pullers, woven neck labels, heat-transfer care prints and swing tags applied cleanly.",
    img: PEXELS.screenPrintTwo,
    cls: "md:col-span-4 aspect-[4/3]",
  },
  {
    n: "07",
    t: "Quality inspection",
    d: "Point-by-point measurement verification against graded spec sheets and visual inspection prior to individual bagging.",
    img: PEXELS.sewingHands,
    cls: "md:col-span-12 aspect-[16/7]",
  },
];

export const BUYER_STEPS = [
  {
    t: "Submit your enquiry",
    d: "Share product categories, reference numbers, target quantities, fabric preferences and customisation requirements.",
  },
  {
    t: "Technical brief review",
    d: "Our merchandising team reviews your artwork or tech pack and confirms fabric options, construction and decoration details.",
  },
  {
    t: "Quotation & sampling",
    d: "Receive a structured B2B quotation alongside pre-production sampling and strike-off options for sign-off.",
  },
  {
    t: "Approval & bulk production",
    d: "Upon sample approval, your order enters scheduled cutting, printing, embroidery and sewing lines.",
  },
  {
    t: "Quality check & dispatch",
    d: "Final inspection, custom labelling, squad or retail packing, and international dispatch with full export documentation.",
  },
];

export const PRIVATE_LABEL_PILLARS = [
  {
    t: "Core block customisation",
    d: "Select from our proven athletic silhouettes and apply your own colourways, fabrics, neck labels and packaging.",
  },
  {
    t: "Bespoke tech-pack development",
    d: "Co-develop proprietary patterns, custom fits and exclusive panel constructions tailored to your brand or league.",
  },
  {
    t: "Retail & squad presentation",
    d: "Complete trim integration including woven labels, silicone badges, barcode stickers, polybags and master cartons.",
  },
];

export const COUNTRIES = [
  "Argentina",
  "Australia",
  "Austria",
  "Bahrain",
  "Belgium",
  "Brazil",
  "Canada",
  "Chile",
  "China",
  "Colombia",
  "Croatia",
  "Czechia",
  "Denmark",
  "Egypt",
  "Finland",
  "France",
  "Germany",
  "Ghana",
  "Greece",
  "Hong Kong SAR",
  "Hungary",
  "India",
  "Indonesia",
  "Ireland",
  "Italy",
  "Japan",
  "Jordan",
  "Kenya",
  "Kuwait",
  "Malaysia",
  "Mexico",
  "Morocco",
  "Netherlands",
  "New Zealand",
  "Nigeria",
  "Norway",
  "Oman",
  "Pakistan",
  "Peru",
  "Philippines",
  "Poland",
  "Portugal",
  "Qatar",
  "Romania",
  "Saudi Arabia",
  "Singapore",
  "South Africa",
  "South Korea",
  "Spain",
  "Sweden",
  "Switzerland",
  "Thailand",
  "Turkey",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Vietnam",
  "Other",
];
