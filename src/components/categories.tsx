import Image from "next/image";
import Link from "next/link";
import { countFor, shopHref, type ShopFilter } from "@/lib/shop";

export type Tile = {
  label: string;
  image: string;
  href: string;
  meta: string;
  tag?: string;
};

const tile = (
  label: string,
  image: string,
  filter: ShopFilter,
  tag?: string,
): Tile => ({
  label,
  image,
  href: shopHref(filter),
  meta: `${countFor(filter)} item${countFor(filter) === 1 ? "" : "s"}`,
  tag,
});

export const categoryTiles: Tile[] = [
  tile("Shimmer Abaya", "/images/shimmer-champagne.jpg", "Shimmer abaya"),
  tile("Printed Kaftans", "/images/shop/jade-garden.jpg", "Printed kaftan"),
  tile("Checks", "/images/shop/navy-check.jpg", "Checks"),
  tile("New In", "/images/shimmer-lilac.jpg", "New in", "New"),
  tile("On Sale", "/images/shop/cherry-blossom.jpg", "On sale", "Sale"),
  {
    label: "Made to Measure",
    image: "/images/fabric-swatches.jpg",
    href: "/about#customise",
    meta: "Your size",
  },
];

export function Categories() {
  return (
    <section
      id="categories"
      aria-labelledby="categories-title"
      className="scroll-mt-28 py-10 md:py-14"
    >
      <div className="container-luxe">
        <div className="flex items-end justify-between gap-4">
          <h2
            id="categories-title"
            className="display text-[clamp(1.9rem,4vw,2.8rem)] text-ink"
          >
            Shop by <em className="italic text-wine">category</em>
          </h2>
          <Link
            href="/categories"
            className="shrink-0 text-[10px] font-medium uppercase tracking-[0.12em] text-wine underline-offset-4 hover:underline"
          >
            View all
          </Link>
        </div>

        <ul className="-mx-6 mt-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-6 md:gap-5 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
          {categoryTiles.map((t) => (
            <li key={t.label} className="w-[104px] shrink-0 snap-start md:w-auto">
              <Link
                href={t.href}
                className="group flex flex-col items-center text-center"
              >
                <span className="relative block aspect-square w-full rounded-full bg-cream p-1.5 ring-1 ring-ink/10 transition-all duration-300 group-hover:ring-2 group-hover:ring-wine">
                  <span className="relative block size-full overflow-hidden rounded-full bg-sand">
                    <Image
                      src={t.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 15vw, 104px"
                      className="object-cover object-[center_18%] transition-transform duration-700 group-hover:scale-110"
                    />
                  </span>
                  {t.tag && (
                    <span className="absolute -right-0.5 top-1 rounded-sm bg-wine px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-ivory">
                      {t.tag}
                    </span>
                  )}
                </span>
                <span className="mt-3 text-[13px] font-medium leading-tight text-ink transition-colors group-hover:text-wine md:text-[14px]">
                  {t.label}
                </span>
                <span className="mt-0.5 text-[10px] text-muted">{t.meta}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
