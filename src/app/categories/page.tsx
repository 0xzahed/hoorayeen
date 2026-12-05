import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { categoryTiles } from "@/components/categories";

export const metadata: Metadata = {
  title: "Categories",
  description:
    "Browse Hoorayeen by category — shimmer abayas, printed kaftans, checks, new arrivals, sale pieces and made-to-measure.",
  alternates: { canonical: "/categories" },
};

export default function CategoriesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Categories" }]}
        eyebrow={`${categoryTiles.length} collections`}
        title={
          <>
            Shop by <em className="italic text-wine">category.</em>
          </>
        }
        intro="Pick a collection to see every piece in it. All of them can be made to your measurements."
      />
      <section className="pb-12 pt-6 md:pb-16 md:pt-10">
        <ul className="container-luxe grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {categoryTiles.map((t, i) => (
            <li key={t.label}>
              <Link
                href={t.href}
                className="group relative block aspect-[4/5] overflow-hidden rounded-lg bg-sand"
              >
                <Image
                  src={t.image}
                  alt=""
                  fill
                  priority={i < 2}
                  sizes="(min-width: 1024px) 31vw, 48vw"
                  className="object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/10 to-transparent"
                />
                {t.tag && (
                  <span className="absolute left-2.5 top-2.5 rounded-sm bg-wine px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-ivory">
                    {t.tag}
                  </span>
                )}
                <span className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                  <span className="block font-display text-[1.2rem] leading-tight text-ivory sm:text-[1.6rem]">
                    {t.label}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-ivory/75 sm:text-[12px]">
                    {t.meta}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
