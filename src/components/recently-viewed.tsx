"use client";

import { useEffect, useState } from "react";
import { getProduct, type ShopProduct } from "@/lib/shop";
import { ProductCard } from "./product-card";

const KEY = "hoorayeen-recent";

function read(): string[] {
  try {
    return JSON.parse(window.localStorage.getItem(KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
}

/** Records a product view. Render on the product page. */
export function TrackView({ id }: { id: string }) {
  useEffect(() => {
    const next = [id, ...read().filter((x) => x !== id)].slice(0, 8);
    window.localStorage.setItem(KEY, JSON.stringify(next));
  }, [id]);
  return null;
}

export function RecentlyViewed({ excludeId }: { excludeId?: string }) {
  const [products, setProducts] = useState<ShopProduct[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read history from localStorage once on mount
    setProducts(
      read()
        .filter((id) => id !== excludeId)
        .map(getProduct)
        .filter((p): p is ShopProduct => Boolean(p))
        .slice(0, 4),
    );
  }, [excludeId]);

  if (products.length === 0) return null;

  return (
    <section aria-labelledby="recent-title" className="py-10 md:py-14">
      <div className="container-luxe">
        <h2 id="recent-title" className="display text-[clamp(1.9rem,4vw,2.8rem)] text-ink">
          Recently <em className="italic text-wine">viewed</em>
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
