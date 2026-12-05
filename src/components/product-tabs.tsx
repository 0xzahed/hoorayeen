"use client";

import Link from "next/link";
import { useState } from "react";
import { matchesFilter, shopHref, shopProducts, type ShopFilter } from "@/lib/shop";
import { ProductCard } from "./product-card";

const tabs: { label: string; filter: ShopFilter }[] = [
  { label: "All", filter: "All" },
  { label: "New in", filter: "New in" },
  { label: "Bestsellers", filter: "Bestsellers" },
  { label: "On sale", filter: "On sale" },
];

export function ProductTabs() {
  const [active, setActive] = useState(0);
  const tab = tabs[active];
  const products = shopProducts.filter((p) => matchesFilter(p, tab.filter)).slice(0, 8);

  return (
    <section aria-labelledby="tabs-title" className="py-10 md:py-14">
      <div className="container-luxe">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 id="tabs-title" className="display text-[clamp(1.9rem,4vw,2.8rem)] text-ink">
            Shop the <em className="italic text-wine">collection</em>
          </h2>
          <div
            role="tablist"
            aria-label="Product groups"
            className="-mx-6 flex gap-2 overflow-x-auto px-6 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {tabs.map((t, i) => (
              <button
                key={t.label}
                role="tab"
                type="button"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={`shrink-0 rounded-md px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.12em] transition-colors ${
                  i === active ? "bg-wine text-ivory" : "bg-cream text-ink/70 hover:text-wine"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div
          role="tabpanel"
          className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7"
        >
          {products.map((p) => (
            <ProductCard key={`${tab.label}-${p.id}`} product={p} />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href={shopHref(tab.filter)}
            className="rounded-md border border-wine px-8 py-3.5 text-[10px] font-medium uppercase tracking-[0.14em] text-wine transition-colors hover:bg-wine hover:text-ivory"
          >
            View all {tab.label === "All" ? "products" : tab.label.toLowerCase()}
          </Link>
        </div>
      </div>
    </section>
  );
}
