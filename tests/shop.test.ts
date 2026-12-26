import { describe, expect, it } from "vitest";
import { allFilters, countFor, discountOf, flashSaleProducts, formatPrice, getProduct, matchesFilter, shopCategories, shopHref, shopProducts } from "@/lib/shop";

describe("shop catalogue", () => {
  it("has unique product ids", () => {
    expect(new Set(shopProducts.map((p) => p.id)).size).toBe(shopProducts.length);
  });

  it("puts every product in exactly one category", () => {
    const total = shopCategories.filter((c) => c !== "All").reduce((sum, c) => sum + countFor(c), 0);
    expect(total).toBe(shopProducts.length);
    expect(countFor("All")).toBe(shopProducts.length);
  });

  it("shows only products with an old price under On sale", () => {
    const onSale = shopProducts.filter((p) => matchesFilter(p, "On sale"));
    expect(onSale.length).toBeGreaterThan(0);
    for (const p of onSale) expect(p.compareAt).toBeGreaterThan(p.price);
  });

  it("gives every flash sale product a lower price than before", () => {
    expect(flashSaleProducts.length).toBeGreaterThan(0);
    for (const p of flashSaleProducts) expect(discountOf(p)).toBeGreaterThan(0);
  });

  it("finds products by id", () => {
    expect(getProduct(shopProducts[0].id)).toBe(shopProducts[0]);
    expect(getProduct("missing")).toBeUndefined();
  });

  it("builds links that lead back to the same filter", () => {
    expect(shopHref()).toBe("/shop");
    for (const f of allFilters.filter((x) => x !== "All")) {
      expect(new URL(shopHref(f), "https://example.com").searchParams.get("filter")).toBe(f);
    }
  });

  it("formats prices in taka", () => {
    expect(formatPrice(125000)).toBe("৳1,25,000");
  });
});
