"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { shopHref, type ShopFilter, type ShopProduct } from "@/lib/shop";

import { ProductCard } from "./product-card";
import { Reveal } from "./reveal";

export function ProductRow({
  id,
  eyebrow,
  title,
  products,
  viewAll,
  tone = "ivory",
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  products: ShopProduct[];
  viewAll?: { filter: ShopFilter; label: string };
  tone?: "ivory" | "cream";
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-28 py-10 md:py-14 ${tone === "cream" ? "bg-cream" : ""}`}
    >
      <div className="container-luxe">
        <Reveal className="flex items-end justify-between gap-3 border-b border-ink/10 pb-5">
          <div>
            <p className="eyebrow text-wine">{eyebrow}</p>
            <h2
              id={`${id}-title`}
              className="display mt-3 text-[clamp(1.75rem,4.8vw,3.4rem)] text-ink"
            >
              {title}
            </h2>
          </div>
          {viewAll && (
            <Link
              href={shopHref(viewAll.filter)}
              className="shrink-0 rounded-md border border-wine/30 px-3 py-2 sm:px-4 sm:py-2.5 text-[10px] font-medium uppercase tracking-[0.14em] text-wine transition-colors hover:bg-wine hover:text-ivory"
            >
              {viewAll.label}
            </Link>
          )}
        </Reveal>

        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:mt-8 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
