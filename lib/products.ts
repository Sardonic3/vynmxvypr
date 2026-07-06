/**
 * Placeholder catalog for VYNMXVYPR.
 *
 * This module intentionally mirrors the shape a real Stripe/Shopify catalog
 * returns (id, handle, price in minor units, variants, images), so swapping the
 * data source later is a single-file change — the UI never has to know whether
 * a product came from here or from a live API.
 */

export type Category = "tops" | "outerwear" | "headwear" | "accessories";

export const CATEGORIES: { id: Category; label: string; blurb: string }[] = [
  { id: "tops", label: "Tops", blurb: "Base signals — tees, longsleeves, hoods." },
  { id: "outerwear", label: "Outerwear", blurb: "Shells for the static." },
  { id: "headwear", label: "Headwear", blurb: "Cover the receiver." },
  { id: "accessories", label: "Accessories", blurb: "Non-clothing hardware." },
];

export interface Product {
  id: string;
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
  {
    id: "vx-001",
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

export function featured(count = 4): Product[] {
  return PRODUCTS.filter((p) => !p.soldOut).slice(0, count);
}
