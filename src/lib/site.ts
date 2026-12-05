export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const site = {
  name: "Hoorayeen",
  tagline: "Elegance in modesty.",
  description:
    "Hoorayeen is a Dhaka-based modest wear label creating considered silhouettes, made-to-measure pieces, and keepsake gifts — elegance in modesty.",
  facebook:
    "https://www.facebook.com/profile.php?id=61573631030498",
  messenger: "https://m.me/61573631030498",
  instagram: "https://www.instagram.com/hoorayeen_/",
  location: "Dhaka, Bangladesh",
  community: "22K+",
} as const;

export const nav = [
  { label: "Collection", href: "#collection" },
  { label: "Our Story", href: "#story" },
  { label: "Customise", href: "#customise" },
  { label: "Gifting", href: "#gifting" },
  { label: "Community", href: "#community" },
] as const;

export type Product = {
  name: string;
  description: string;
  meta: string;
  tag: string;
  image: string;
  alt: string;
};

export const products: Product[] = [
  {
    name: "The Azure Abaya",
    description:
      "A shimmer-finish abaya with a matching hijab — soft, fluid, and quietly luminous.",
    meta: "Signature piece",
    tag: "The signature",
    image: "/images/azure-abaya.jpg",
    alt: "A light blue shimmer abaya with a matching hijab, displayed on a mannequin in a warm studio.",
  },
  {
    name: "Midnight Bloom",
    description:
      "A relaxed floral kaftan with a generous sleeve and an easy, flowing fall.",
    meta: "Customisable",
    tag: "New in",
    image: "/images/kaftan-midnight.jpg",
    alt: "A black kaftan with a delicate gold and cream floral print, photographed on a hanger.",
  },
  {
    name: "Rosewood Garden",
    description:
      "A softly printed kaftan, cut to your length and finished to your measurements.",
    meta: "Customisable",
    tag: "Made to measure",
    image: "/images/kaftan-rose.jpg",
    alt: "A black kaftan with a purple floral print, photographed on a hanger.",
  },
];

export const customSteps = [
  {
    number: "01",
    title: "Choose your piece",
    body: "Pick a silhouette from the edit, or bring us an inspiration you have in mind.",
  },
  {
    number: "02",
    title: "Share your measurements",
    body: "Send your size and the details you love — sleeve, length, pockets, and finish.",
  },
  {
    number: "03",
    title: "We tailor it",
    body: "Your piece is cut and finished to your measurements in our Dhaka atelier.",
  },
  {
    number: "04",
    title: "Receive & enjoy",
    body: "Delivered with care, wrapped and ready for the moment.",
  },
];

export const values = [
  {
    title: "Thoughtful design",
    body: "Modest silhouettes with considered details — nothing extra, nothing missing.",
  },
  {
    title: "Made for you",
    body: "Custom sizing and personal finishes, because a beautiful piece should feel like yours.",
  },
  {
    title: "Wrapped with care",
    body: "Every order is packed with intention, whether it is for you or someone you love.",
  },
];
