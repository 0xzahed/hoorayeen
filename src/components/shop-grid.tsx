"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Sparkle } from "lucide-react";
import {
  allFilters,
  countFor,
  matchesFilter,
  quickFilters,
  shopCategories,
  shopHref,
  shopProducts,
  type ShopFilter,
} from "@/lib/shop";
import { ProductCard } from "./product-card";

const sorts = {
  featured: "Featured",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  discount: "Biggest discount",
} as const;
type SortKey = keyof typeof sorts;

export function ShopGrid({
  initialFilter = "All",
  pageSize = 8,
  syncUrl = false,
}: {
  initialFilter?: ShopFilter;
  pageSize?: number;
  syncUrl?: boolean;
}) {
  const [filter, setFilter] = useState<ShopFilter>(initialFilter);
  const [sort, setSort] = useState<SortKey>("featured");
  const [showAll, setShowAll] = useState(false);

  const select = (f: ShopFilter) => {
    setFilter(f);
    setShowAll(false);
    if (syncUrl) window.history.replaceState(null, "", shopHref(f));
  };

  const filtered = shopProducts.filter((p) => matchesFilter(p, filter));
  const sorted = [...filtered].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "discount")
      return (
        (b.compareAt ? 1 - b.price / b.compareAt : 0) -
        (a.compareAt ? 1 - a.price / a.compareAt : 0)
      );
    return 0;
  });
  const visible = showAll ? sorted : sorted.slice(0, pageSize);

  return (
    <>
      <div className="mt-6 border-y border-ink/10 py-3 md:mt-8 md:py-4">
        <div
          role="group"
          aria-label="Filter products"
          className="-mx-6 flex gap-2 overflow-x-auto px-6 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {shopCategories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => select(c)}
              className={`shrink-0 whitespace-nowrap rounded-md px-3.5 py-2 text-[11px] font-medium transition-colors ${
                filter === c
                  ? "bg-wine text-ivory"
                  : "bg-cream text-ink/75 hover:text-wine"
              }`}
            >
              {c} <span className="opacity-60">({countFor(c)})</span>
            </button>
          ))}
          <span aria-hidden="true" className="mx-1 w-px shrink-0 self-stretch bg-ink/10" />
          {quickFilters.map((q) => (
            <button
              key={q}
              type="button"
              aria-pressed={filter === q}
              onClick={() => select(filter === q ? "All" : q)}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border px-3.5 py-2 text-[11px] font-medium transition-colors ${
                filter === q
                  ? "border-wine bg-wine text-ivory"
                  : "border-gold/50 text-wine hover:border-wine"
              }`}
            >
              <Sparkle className={`size-3 ${filter === q ? "text-gold-soft" : "text-gold"}`} />
              {q} <span className="opacity-60">({countFor(q)})</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-[12px] text-muted">
          {visible.length} of {filtered.length} products
        </p>
        <label className="inline-flex items-center gap-2 text-[12px] text-muted">
          <span className="hidden sm:inline">Sort by</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            aria-label="Sort products"
            className="rounded-md border border-ink/15 bg-ivory px-3 py-2 text-[12px] text-ink focus:border-wine focus:outline-none"
          >
            {Object.entries(sorts).map(([k, label]) => (
              <option key={k} value={k}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7">
        {visible.map((product, i) => (
          <ProductCard key={product.id} product={product} priority={i < 4} />
        ))}
      </div>

      {sorted.length > pageSize && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="rounded-md border border-wine px-8 py-4 text-[10px] font-medium uppercase tracking-[0.14em] text-wine transition-colors hover:bg-wine hover:text-ivory"
          >
            {showAll ? "Show less" : `View all ${sorted.length} pieces`}
          </button>
        </div>
      )}
    </>
  );
}

/** Reads ?filter= from the URL. Render inside <Suspense>. */
export function ShopGridFromUrl() {
  const param = useSearchParams().get("filter");
  const initial = allFilters.find((f) => f === param) ?? "All";
  return (
    <ShopGrid key={initial} initialFilter={initial} pageSize={100} syncUrl />
  );
}
