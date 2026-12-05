import type { MetadataRoute } from "next";
import { shopProducts } from "@/lib/shop";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/shop", "/categories", "/sale", "/about", "/contact", "/faq"].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  const products = shopProducts.map((p) => ({
    url: `${SITE_URL}/product/${p.id}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));
  return [...pages, ...products];
}
