import Image from "next/image";
import Link from "next/link";
import { shopHref } from "@/lib/shop";

const banners = [
  {
    eyebrow: "New collection",
    title: "The Shimmer Edit",
    body: "Six shades, one soft shimmer.",
    cta: "Shop now",
    href: shopHref("Shimmer abaya"),
    image: "/images/shimmer-blush.jpg",
    tone: "bg-wine text-ivory",
    sub: "text-gold-soft",
  },
  {
    eyebrow: "Everyday wear",
    title: "Printed Kaftans",
    body: "Easy prints for every day.",
    cta: "Explore",
    href: shopHref("Printed kaftan"),
    image: "/images/shop/bloom-noir.jpg",
    tone: "bg-sand text-ink",
    sub: "text-wine",
  },
];

export function PromoBanners() {
  return (
    <section aria-label="Featured collections" className="pb-10 md:pb-14">
      <div className="container-luxe grid gap-4 md:grid-cols-2 md:gap-6">
        {banners.map((b) => (
          <Link
            key={b.title}
            href={b.href}
            className={`group relative flex min-h-[220px] overflow-hidden rounded-lg sm:min-h-[260px] ${b.tone}`}
          >
            <div className="relative z-10 flex w-[58%] flex-col justify-center p-6 sm:p-8">
              <p className={`text-[10px] font-medium uppercase tracking-[0.14em] ${b.sub}`}>
                {b.eyebrow}
              </p>
              <p className="mt-2 font-display text-[1.9rem] leading-none sm:text-[2.4rem]">
                {b.title}
              </p>
              <p className="mt-2 text-[12px] opacity-75">{b.body}</p>
              <span className="mt-5 inline-flex w-fit rounded-md bg-ivory px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.14em] text-wine transition-colors group-hover:bg-gold-soft">
                {b.cta}
              </span>
            </div>
            <div className="absolute inset-y-0 right-0 w-[48%]">
              <Image
                src={b.image}
                alt=""
                fill
                sizes="(min-width: 768px) 24vw, 48vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
