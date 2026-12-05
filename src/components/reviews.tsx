import Image from "next/image";
import { site } from "@/lib/site";
import { BadgeCheck, Quote, Star } from "lucide-react";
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
    <div
      className="flex gap-0.5 text-gold"
      role="img"
      aria-label="5 out of 5 stars"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="size-3.5"
          fill="currentColor"
          strokeWidth={0}
        />
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="scroll-mt-16 bg-cream pb-10 pt-7 md:py-14"
    >
      <div className="container-luxe">
        {/* On mobile the heading sticks under the header while the cards
            scroll past, so the cards never show without their title. */}
        <div className="sticky top-[64px] z-20 -mx-6 bg-cream/95 px-6 py-3 backdrop-blur md:static md:mx-0 md:bg-transparent md:p-0 md:backdrop-blur-none">
          <Reveal className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-wine">Reviews</p>
              <h2
                id="reviews-title"
                className="display mt-1.5 text-[clamp(1.55rem,5vw,3.6rem)] text-ink md:mt-3"
              >
                Loved by our <em className="italic text-wine">community.</em>
              </h2>
            </div>
            <div className="shrink-0">
              <div className="text-right">
                <p className="font-display text-[1.75rem] leading-none text-wine md:text-5xl">
                  {site.community}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted">
                  <span className="hidden sm:inline">Community on </span>
                  Facebook
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="-mx-6 mt-3 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 pb-4 pt-1 [scrollbar-width:none] md:mx-0 md:mt-8 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:p-0 [&::-webkit-scrollbar]:hidden">
          {reviews.map((r, i) => (
            <Reveal
              key={i}
              delay={i * 100}
              className="w-[85%] min-w-0 shrink-0 snap-start sm:w-[60%] md:w-auto"
            >
              <figure className="relative flex h-full flex-col rounded-xl bg-ivory p-4 ring-1 ring-ink/[0.06] shadow-[0_8px_24px_-16px_rgba(42,33,30,0.35)] md:p-6">
                <Quote
                  aria-hidden="true"
                  className="absolute right-4 top-4 size-7 text-gold/25 md:size-8"
                  fill="currentColor"
                  strokeWidth={0}
                />
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-wine font-display text-lg text-ivory">
                    {r.name.charAt(0)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-semibold text-ink">
                      {r.name}
                    </p>
                    <p className="flex items-center gap-1 text-[11px] text-muted">
                      <BadgeCheck className="size-3.5 text-wine" />
                      Verified buyer · {r.city}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <Stars />
                </div>
                <blockquote className="mt-2 flex-1 text-[14px] leading-relaxed text-ink/80">
                  {r.text}
                </blockquote>

                <figcaption className="mt-4 flex items-center gap-3 rounded-lg bg-cream p-2">
                  <div className="relative size-11 shrink-0 overflow-hidden rounded-md bg-sand">
                    <Image
                      src={r.image}
                      alt=""
                      fill
                      sizes="44px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.12em] text-muted">
                      Purchased
                    </p>
                    <p className="truncate text-[13px] font-medium text-ink">
                      {r.product}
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
