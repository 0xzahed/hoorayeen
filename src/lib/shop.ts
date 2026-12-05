// Shop catalogue used by every page (home, /shop, /product/[id], cart).
// NOTE: prices, discounts, badges and product names are PLACEHOLDERS —
// replace them with real values before launch.

export type ShopCategory = "Shimmer abaya" | "Printed kaftan" | "Checks";

export type ShopColour = {
  name: string;
  swatch: string;
  image: string;
};

export type ShopProduct = {
  id: string;
  name: string;
  category: ShopCategory;
  price: number;
  compareAt?: number;
  badge?: "New" | "Bestseller" | "Few left";
  colours: ShopColour[];
  /** true when the price comes from the flash sale */
  flash?: boolean;
};

export const sizes = ["S", "M", "L", "XL", "Custom"] as const;
export type Size = (typeof sizes)[number];

export const shopCategories = [
  "All",
  "Shimmer abaya",
  "Printed kaftan",
  "Checks",
] as const;

export const quickFilters = ["New in", "Bestsellers", "On sale"] as const;
export type ShopFilter =
  | (typeof shopCategories)[number]
  | (typeof quickFilters)[number];

export const allFilters: ShopFilter[] = [...shopCategories, ...quickFilters];

const one = (name: string, swatch: string, file: string): ShopColour[] => [
  { name, swatch, image: `/images/shop/${file}.jpg` },
];

const baseProducts: ShopProduct[] = [
  {
    id: "shimmer-abaya",
    name: "Shimmer Abaya Set",
    category: "Shimmer abaya",
    price: 3450,
    badge: "New",
    colours: [
      { name: "Azure", swatch: "#a9c4e0", image: "/images/shimmer-azure.jpg" },
      { name: "Wine", swatch: "#7a1a2a", image: "/images/shimmer-wine.jpg" },
      { name: "Champagne", swatch: "#d9cba9", image: "/images/shimmer-champagne.jpg" },
      { name: "Lilac", swatch: "#b9a1d6", image: "/images/shimmer-lilac.jpg" },
      { name: "Blush", swatch: "#e6c3c0", image: "/images/shimmer-blush.jpg" },
      { name: "Noir", swatch: "#1f1b1b", image: "/images/shimmer-black.jpg" },
    ],
  },
  {
    id: "bloom-noir",
    name: "Bloom Noir",
    category: "Printed kaftan",
    price: 1950,
    badge: "Bestseller",
    colours: one("Noir floral", "#2a1f2b", "bloom-noir"),
  },
  {
    id: "jade-garden",
    name: "Jade Garden",
    category: "Printed kaftan",
    price: 2150,
    badge: "New",
    colours: one("Jade", "#1f6b62", "jade-garden"),
  },
  {
    id: "cherry-blossom",
    name: "Cherry Blossom",
    category: "Printed kaftan",
    price: 1950,
    colours: one("Cherry", "#9e1f2e", "cherry-blossom"),
  },
  {
    id: "rose-patchwork",
    name: "Rose Patchwork",
    category: "Printed kaftan",
    price: 2050,
    compareAt: 2450,
    colours: one("Rose", "#b04a66", "rose-patchwork"),
  },
  {
    id: "mocha-daisy",
    name: "Mocha Daisy",
    category: "Printed kaftan",
    price: 1850,
    colours: one("Mocha", "#7a5a44", "mocha-daisy"),
  },
  {
    id: "pink-petal",
    name: "Pink Petal",
    category: "Printed kaftan",
    price: 1850,
    badge: "Few left",
    colours: one("Pink", "#e3a6c9", "pink-petal"),
  },
  {
    id: "autumn-leaf",
    name: "Autumn Leaf",
    category: "Printed kaftan",
    price: 1950,
    colours: one("Blush leaf", "#d8b9b0", "autumn-leaf"),
  },
  {
    id: "navy-check",
    name: "Navy Check",
    category: "Checks",
    price: 1750,
    colours: one("Navy", "#2c3550", "navy-check"),
  },
  {
    id: "sand-check",
    name: "Sand Check",
    category: "Checks",
    price: 1750,
    badge: "Bestseller",
    colours: one("Sand", "#c9a98a", "sand-check"),
  },
  {
    id: "sage-check",
    name: "Sage Check",
    category: "Checks",
    price: 1750,
    colours: one("Sage", "#a9c98a", "sage-check"),
  },
  {
    id: "lilac-check",
    name: "Lilac Check",
    category: "Checks",
    price: 1750,
    compareAt: 1990,
    colours: one("Lilac", "#a68fb5", "lilac-check"),
  },
];

// Flash sale — PLACEHOLDER prices. Set FLASH_SALE_END to a real end time
// (ISO string); when null, the countdown runs to midnight each day.
export const FLASH_SALE_END: string | null = null;

const flashPrices: Record<string, number> = {
  "cherry-blossom": 1590,
  "mocha-daisy": 1490,
  "navy-check": 1390,
  "autumn-leaf": 1590,
};

export const shopProducts: ShopProduct[] = baseProducts.map((p) =>
  flashPrices[p.id]
    ? {
        ...p,
        price: flashPrices[p.id],
        compareAt: p.compareAt ?? p.price,
        flash: true,
      }
    : p,
);

export const flashSaleProducts = shopProducts.filter((p) => p.flash);

export function getProduct(id: string) {
  return shopProducts.find((p) => p.id === id);
}

export function matchesFilter(product: ShopProduct, filter: ShopFilter) {
  if (filter === "All") return true;
  if (filter === "New in") return product.badge === "New";
  if (filter === "Bestsellers") return product.badge === "Bestseller";
  if (filter === "On sale") return Boolean(product.compareAt);
  return product.category === filter;
}

export function countFor(filter: ShopFilter) {
  return shopProducts.filter((p) => matchesFilter(p, filter)).length;
}

export function shopHref(filter: ShopFilter = "All") {
  return filter === "All"
    ? "/shop"
    : `/shop?filter=${encodeURIComponent(filter)}`;
}

export function discountOf(p: ShopProduct) {
  return p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
}

export const formatPrice = (amount: number) =>
  `৳${amount.toLocaleString("en-IN")}`;

const copy: Record<ShopCategory, { description: string; details: string[] }> = {
  "Shimmer abaya": {
    description:
      "An open abaya in a fluid shimmer fabric, worn over a matching inner dress and finished with a coordinating hijab. Light enough to layer, and made to catch the light softly.",
    details: [
      "Three-piece set: open abaya, inner dress and hijab",
      "Shimmer-finish georgette with a soft drape",
      "Wide butterfly sleeve",
      "Made to your measurements on request",
    ],
  },
  "Printed kaftan": {
    description:
      "A relaxed, full-length kaftan with a V neckline and a generous sleeve, cut in a soft printed fabric for everyday wear.",
    details: [
      "Front-opening kaftan with a V neckline",
      "Soft, breathable printed fabric",
      "Relaxed fit with a flared sleeve",
      "Length and sleeve can be customised",
    ],
  },
  Checks: {
    description:
      "An easy everyday kaftan in a woven check, with a clean V neckline and a straight, relaxed fall.",
    details: [
      "Front-opening kaftan with a V neckline",
      "Woven check fabric",
      "Relaxed straight fit",
      "Length and sleeve can be customised",
    ],
  },
};

export function productCopy(p: ShopProduct) {
  return copy[p.category];
}

export const productCareNotes = [
  "Gentle hand wash in cold water",
  "Do not bleach or tumble dry",
  "Iron on low heat, inside out",
];
