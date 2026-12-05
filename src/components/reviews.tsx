import Image from "next/image";
import { site } from "@/lib/site";
import { StarIcon } from "./icons";
import { Reveal } from "./reveal";

// NOTE: PLACEHOLDER reviews — replace with real customer reviews
// (e.g. from the Facebook page) before launch.
const reviews = [
  {
    name: "Customer name",
    city: "Dhaka",
    product: "Shimmer Abaya Set — Champagne",
    image: "/images/shimmer-champagne.jpg",
    text: "Placeholder review — the fabric has a soft shimmer and the fit was exactly to my measurements.",
  },
  {
    name: "Customer name",
    city: "Chattogram",
    product: "Bloom Noir",
    image: "/images/shop/bloom-noir.jpg",
    text: "Placeholder review — comfortable for everyday wear, and the print looks even better in person.",
  },
  {
    name: "Customer name",
    city: "Sylhet",
    product: "Sand Check",
    image: "/images/shop/sand-check.jpg",
    text: "Placeholder review — ordering on Messenger was easy and the team helped me choose my size.",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-gold" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon key={i} className="size-3" />
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="scroll-mt-28 bg-cream py-10 md:py-14"
    >
      <div className="container-luxe">
        <Reveal className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-wine">Reviews</p>
            <h2
              id="reviews-title"
              className="display mt-3 text-[clamp(1.75rem,5vw,3.6rem)] text-ink"
            >
              Loved by our <em className="italic text-wine">community.</em>
            </h2>
          </div>
          <div className="shrink-0">
            <div className="text-right">
              <p className="font-display text-3xl leading-none text-wine md:text-5xl">{site.community}</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted">
                <span className="hidden sm:inline">Community on </span>Facebook
              </p>
            </div>
          </div>
        </Reveal>

        <div className="-mx-6 mt-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:mx-0 md:mt-8 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={i * 100} className="w-[82%] min-w-0 shrink-0 snap-start md:w-auto">
              <figure className="flex h-full flex-col rounded-xl bg-ivory p-5 shadow-[0_30px_60px_-50px_rgba(42,33,30,0.6)] md:p-7">
                <Stars />
                <blockquote className="mt-4 flex-1 font-display text-[1.1rem] leading-snug text-ink md:text-[1.3rem]">
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-4 border-t border-ink/10 pt-5">
                  <div className="arch-small relative h-14 w-11 shrink-0 overflow-hidden bg-sand">
                    <Image src={r.image} alt="" fill sizes="44px" className="object-cover object-top" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium text-ink">
                      {r.name} <span className="font-normal text-muted">· {r.city}</span>
                    </p>
                    <p className="truncate text-[10px] uppercase tracking-[0.14em] text-wine/80">
                      Bought: {r.product}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
