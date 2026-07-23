/**
 * Placeholder catalog for VYNMXVYPR.
 *
 * This module intentionally mirrors the shape a real Stripe/Shopify catalog
 * returns (id, handle, price in minor units, variants, images), so swapping the
 * data source later is a single-file change — the UI never has to know whether
 * a product came from here or from a live API.
 */

export type Category = "tops" | "outerwear" | "headwear" | "accessories";

/** SIGNAL-LOST label the piece belongs to (see lib/brand.tsx). */
export type Brand = "vypr" | "vynm";

/** Drop architecture — ranges are the shop's primary filter tabs. */
export type Range = "rebel" | "molt" | "apex";

export const RANGES: { id: Range; label: string }[] = [
  { id: "rebel", label: "REBEL" },
  { id: "molt", label: "MOLT" },
  { id: "apex", label: "APEX" },
];

/** Print/make methods surfaced on product pages. */
export type Method = "Embroidery" | "Puff Print" | "DTG" | "AOP";

export const CATEGORIES: { id: Category; label: string; blurb: string }[] = [
  { id: "tops", label: "Tops", blurb: "Base signals — tees, longsleeves, hoods." },
  { id: "outerwear", label: "Outerwear", blurb: "Shells for the static." },
  { id: "headwear", label: "Headwear", blurb: "Cover the receiver." },
  { id: "accessories", label: "Accessories", blurb: "Non-clothing hardware." },
];

export interface Product {
  id: string;
  /** which label carries it — VYPR (menswear) or VYNM (womenswear) */
  brand: Brand;
  /** drop range — REBEL / MOLT / APEX */
  range: Range;
  /** design series (SCRAWL, MURAL, SKIN, NOCTURNE, OMEN, HEX, MIRAGE) */
  series: string;
  /** print/make method */
  method: Method;
  /**
   * Real product photography. All placeholders ship as `null` — set a path
   * and the image renders automatically (placeholders never go to a public
   * launch; the generated tiles are build-time stand-ins only).
   */
  img: string | null;
  handle: string;
  name: string;
  category: Category;
  /** price in minor units (cents) */
  price: number;
  /** short eerie one-liner */
  tagline: string;
  description: string;
  sizes: string[];
  /** two-stop gradient used to render the placeholder "distortion" tile */
  swatch: [string, string];
  /** a short lore tag shown on the product page */
  drop: string;
  soldOut?: boolean;
  /**
   * When set, the tile renders the actual garment + typographic design (from
   * the art registry) instead of the gradient placeholder — used by the
   * QUIET SIGNALS minimal-type drop.
   */
  typeArt?: { artId: string; artColor: string; bodyColor: string };
}

export const CURRENCY = "USD";

export function formatPrice(minor: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: CURRENCY,
    minimumFractionDigits: 0,
  }).format(minor / 100);
}

const APPAREL = ["XS", "S", "M", "L", "XL", "XXL"];
const ONE = ["OS"];

export const PRODUCTS: Product[] = [
  // ---- DROP 02 / QUIET SIGNALS — minimal type tees (leads the shop) ----
  {
    id: "vx-101",
    brand: "vypr",
    range: "apex",
    series: "SCRAWL",
    method: "Puff Print",
    img: null,
    handle: "dead-air-tee",
    name: "DEAD AIR TEE",
    category: "tops",
    price: 7200,
    tagline: "Nothing, on every channel.",
    description:
      "Heavyweight 240gsm cotton, boxed fit. Two words, hairline rules, set wide and low-key across the chest. The loudest thing about it is what it doesn't say.",
    sizes: APPAREL,
    swatch: ["#e8e8e6", "#0a0a0b"],
    drop: "DROP 02 / QUIET SIGNALS",
    typeArt: { artId: "type-dead-air", artColor: "#e8e8e6", bodyColor: "#0a0a0b" },
  },
  {
    id: "vx-102",
    brand: "vynm",
    range: "apex",
    series: "SCRAWL",
    method: "DTG",
    img: null,
    handle: "void-tee",
    name: "VOID. TEE",
    category: "tops",
    price: 6800,
    tagline: "Say less.",
    description:
      "One word and a full stop. Center chest, display face, tracked out. Ink-black body, bone print — reads like a closed door.",
    sizes: APPAREL,
    swatch: ["#e8e8e6", "#050506"],
    drop: "DROP 02 / QUIET SIGNALS",
    typeArt: { artId: "type-void", artColor: "#e8e8e6", bodyColor: "#050506" },
  },
  {
    id: "vx-103",
    brand: "vynm",
    range: "molt",
    series: "SCRAWL",
    method: "DTG",
    img: null,
    handle: "ghost-tee",
    name: "GHOST TEE",
    category: "tops",
    price: 7200,
    tagline: "Three exposures. No subject.",
    description:
      "The word printed three times, each pass fainter and a hair off-register — a double exposure of something that was never there. Ultraviolet on void.",
    sizes: APPAREL,
    swatch: ["#a855f7", "#0a0a0b"],
    drop: "DROP 02 / QUIET SIGNALS",
    typeArt: { artId: "type-ghost", artColor: "#a855f7", bodyColor: "#0a0a0b" },
  },
  {
    id: "vx-104",
    brand: "vypr",
    range: "apex",
    series: "SCRAWL",
    method: "Puff Print",
    img: null,
    handle: "static-tee",
    name: "STATIC TEE",
    category: "tops",
    price: 6800,
    tagline: "White noise, worn quiet.",
    description:
      "Inverted: bone body, void print. Six letters tracked to a whisper with a single square full stop. The quietest piece in the room.",
    sizes: APPAREL,
    swatch: ["#0a0a0b", "#e8e8e6"],
    drop: "DROP 02 / QUIET SIGNALS",
    typeArt: { artId: "type-static", artColor: "#0a0a0b", bodyColor: "#e8e8e6" },
  },
  {
    id: "vx-105",
    brand: "vypr",
    range: "molt",
    series: "SCRAWL",
    method: "DTG",
    img: null,
    handle: "after-midnight-tee",
    name: "00:00 TEE",
    category: "tops",
    price: 7500,
    tagline: "The hour that isn't.",
    description:
      "Digits only, with a microtype caption for those who lean in: AFTER MIDNIGHT. For the version of you that only exists then.",
    sizes: APPAREL,
    swatch: ["#e8e8e6", "#0a0a0b"],
    drop: "DROP 02 / QUIET SIGNALS",
    typeArt: { artId: "type-0000", artColor: "#e8e8e6", bodyColor: "#0a0a0b" },
  },
  {
    id: "vx-106",
    brand: "vynm",
    range: "molt",
    series: "SCRAWL",
    method: "Embroidery",
    img: null,
    handle: "unseen-tee",
    name: "UNSEEN TEE",
    category: "tops",
    price: 7000,
    tagline: "Read between.",
    description:
      "One word, struck through. Printed tonal on ash so it surfaces only at an angle — redacted for everyone who isn't looking.",
    sizes: APPAREL,
    swatch: ["#e8e8e6", "#1a1a1d"],
    drop: "DROP 02 / QUIET SIGNALS",
    typeArt: { artId: "type-unseen", artColor: "#e8e8e6", bodyColor: "#1a1a1d" },
  },
  // ---- DROP 00/01 archive ----
  {
    id: "vx-001",
    brand: "vypr",
    range: "rebel",
    series: "MURAL",
    method: "DTG",
    img: null,
    handle: "null-signal-tee",
    name: "NULL SIGNAL TEE",
    category: "tops",
    price: 6500,
    tagline: "No carrier. No return.",
    description:
      "Heavyweight 240gsm cotton, boxed fit. Front bears a decayed transmission print that shifts under UV. Screened by hand — every dropout is unrepeatable.",
    sizes: APPAREL,
    swatch: ["#a855f7", "#0a0a0b"],
    drop: "DROP 00 / GHOST FREQUENCY",
  },
  {
    id: "vx-002",
    brand: "vypr",
    range: "rebel",
    series: "NOCTURNE",
    method: "Embroidery",
    img: null,
    handle: "static-hood",
    name: "STATIC HOOD",
    category: "tops",
    price: 14500,
    tagline: "Wear the noise floor.",
    description:
      "Double-layer hood, 480gsm loopback. Interior lined with a scanline jacquard you feel more than see. Drawcords tipped in machined aluminum.",
    sizes: APPAREL,
    swatch: ["#22d3ee", "#0a0a0b"],
    drop: "DROP 00 / GHOST FREQUENCY",
  },
  {
    id: "vx-003",
    brand: "vynm",
    range: "rebel",
    series: "SKIN",
    method: "DTG",
    img: null,
    handle: "revenant-longsleeve",
    name: "REVENANT LONGSLEEVE",
    category: "tops",
    price: 8500,
    tagline: "It follows.",
    description:
      "Wraparound sleeve print of a figure that never fully resolves. Ribbed cuffs, tonal side seam. Reads black in daylight, violet in the dark.",
    sizes: APPAREL,
    swatch: ["#7cff5a", "#050506"],
    drop: "DROP 00 / GHOST FREQUENCY",
  },
  {
    id: "vx-004",
    brand: "vypr",
    range: "apex",
    series: "NOCTURNE",
    method: "AOP",
    img: null,
    handle: "dead-channel-shell",
    name: "DEAD CHANNEL SHELL",
    category: "outerwear",
    price: 32000,
    tagline: "Sealed against the signal.",
    description:
      "3-layer waterproof shell, taped seams, magnetic storm flap. Back panel screened with a full-bleed static field. Packs into its own chest pocket.",
    sizes: APPAREL,
    swatch: ["#a855f7", "#8b1a1a"],
    drop: "DROP 00 / GHOST FREQUENCY",
  },
  {
    id: "vx-005",
    brand: "vypr",
    range: "molt",
    series: "NOCTURNE",
    method: "Embroidery",
    img: null,
    handle: "interference-vest",
    name: "INTERFERENCE VEST",
    category: "outerwear",
    price: 21000,
    tagline: "Between the frames.",
    description:
      "Insulated tactical vest, eight-pocket array, laser-cut MOLLE ghosting. Reflective piping that only wakes under a flash.",
    sizes: APPAREL,
    swatch: ["#22d3ee", "#1a1a1d"],
    drop: "DROP 01 / LOWER FREQUENCIES",
    soldOut: true,
  },
  {
    id: "vx-006",
    brand: "vynm",
    range: "rebel",
    series: "SKIN",
    method: "Embroidery",
    img: null,
    handle: "wraith-balaclava",
    name: "WRAITH BALACLAVA",
    category: "headwear",
    price: 5500,
    tagline: "Cover the receiver.",
    description:
      "Ribbed merino balaclava, single ovular aperture. Sits under a hood without bulk. The last thing they remember is nothing.",
    sizes: ONE,
    swatch: ["#050506", "#a855f7"],
    drop: "DROP 00 / GHOST FREQUENCY",
  },
  {
    id: "vx-007",
    brand: "vypr",
    range: "rebel",
    series: "SCRAWL",
    method: "Embroidery",
    img: null,
    handle: "lost-frequency-cap",
    name: "LOST FREQUENCY CAP",
    category: "headwear",
    price: 4800,
    tagline: "Tuned to nothing.",
    description:
      "Unstructured 6-panel, washed black twill. Sigil embroidered in phantom thread — visible only at an angle. Antique brass slider.",
    sizes: ONE,
    swatch: ["#7cff5a", "#0a0a0b"],
    drop: "DROP 00 / GHOST FREQUENCY",
  },
  {
    id: "vx-008",
    brand: "vynm",
    range: "molt",
    series: "NOCTURNE",
    method: "Embroidery",
    img: null,
    handle: "phantom-beanie",
    name: "PHANTOM BEANIE",
    category: "headwear",
    price: 4200,
    tagline: "Warmth from the void.",
    description:
      "Chunky rib watch cap, folded brim. Woven loop tag flickers between violet and cyan depending on the light source.",
    sizes: ONE,
    swatch: ["#a855f7", "#22d3ee"],
    drop: "DROP 01 / LOWER FREQUENCIES",
  },
  {
    id: "vx-009",
    brand: "vypr",
    range: "molt",
    series: "MURAL",
    method: "AOP",
    img: null,
    handle: "carrier-crossbody",
    name: "CARRIER CROSSBODY",
    category: "accessories",
    price: 9500,
    tagline: "Carry the dead air.",
    description:
      "Water-resistant sling, magnetic Fidlock closure, hidden RFID-blocked pocket. Webbing printed with a repeating decayed waveform.",
    sizes: ONE,
    swatch: ["#1a1a1d", "#7cff5a"],
    drop: "DROP 00 / GHOST FREQUENCY",
  },
  {
    id: "vx-010",
    brand: "vynm",
    range: "rebel",
    series: "HEX",
    method: "Embroidery",
    img: null,
    handle: "hex-patch-set",
    name: "HEX PATCH SET",
    category: "accessories",
    price: 2400,
    tagline: "Mark what's yours.",
    description:
      "Set of three woven morale patches — sigil, waveform, and a redacted glyph. Hook backing. Apply and never explain.",
    sizes: ONE,
    swatch: ["#8b1a1a", "#0a0a0b"],
    drop: "DROP 00 / GHOST FREQUENCY",
  },
  {
    id: "vx-011",
    brand: "vynm",
    range: "apex",
    series: "MURAL",
    method: "AOP",
    img: null,
    handle: "deadzone-case",
    name: "DEADZONE PHONE CASE",
    category: "accessories",
    price: 3900,
    tagline: "It was never charged.",
    description:
      "Shock-absorbing case, soft-touch matte. Back embossed with the lost-signal sigil. Fits the last three model years.",
    sizes: ONE,
    swatch: ["#22d3ee", "#050506"],
    drop: "DROP 01 / LOWER FREQUENCIES",
  },
  {
    id: "vx-012",
    brand: "vynm",
    range: "apex",
    series: "NOCTURNE",
    method: "AOP",
    img: null,
    handle: "severance-scarf",
    name: "SEVERANCE SCARF",
    category: "accessories",
    price: 7200,
    tagline: "Cut the line.",
    description:
      "Oversized brushed-modal scarf, raw fringe. Full-length gradient from void black to ultraviolet, like a signal fading to nothing.",
    sizes: ONE,
    swatch: ["#0a0a0b", "#a855f7"],
    drop: "DROP 00 / GHOST FREQUENCY",
  },
];

export function getProduct(handle: string): Product | undefined {
  return PRODUCTS.find((p) => p.handle === handle);
}

export function byCategory(category: Category | "all"): Product[] {
  if (category === "all") return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === category);
}

export function byBrand(brand: Brand): Product[] {
  return PRODUCTS.filter((p) => p.brand === brand);
}

export function featured(count = 4, brand?: Brand): Product[] {
  const pool = brand ? byBrand(brand) : PRODUCTS;
  return pool.filter((p) => !p.soldOut).slice(0, count);
}
