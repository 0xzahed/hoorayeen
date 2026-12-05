import Image from "next/image";
import Link from "next/link";

import { Seal } from "./seal";
import { ShimmerShowcase } from "./shimmer-showcase";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-48 size-[620px] rounded-full bg-gold-soft/25 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-56 top-1/2 hidden select-none font-display text-[30rem] leading-none text-wine/[0.035] lg:block"
      >
        H
      </div>

      <div className="container-luxe relative grid gap-12 pb-14 pt-7 md:pt-12 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-16 lg:pt-14">
        <div className="relative z-10 lg:col-span-6">
          <p className="eyebrow hero-up flex items-center gap-3 text-wine">
            <span className="rounded-full bg-wine px-2.5 py-1 text-[10px] tracking-[0.14em] text-ivory">
              New
            </span>
            The shimmer edit · Dhaka
          </p>

          <h1 className="display hero-up mt-5 md:mt-7 text-[clamp(2.9rem,11vw,5.6rem)] text-ink [animation-delay:120ms]">
            Elegance
            <br />
            in <em className="italic text-wine">modesty.</em>
          </h1>

          <p className="hero-up mt-5 max-w-md text-[14px] md:mt-8 md:text-[15px] leading-[1.85] text-ink/65 [animation-delay:240ms]">
            A shimmer-finish open abaya with a matching hijab, now in six
            shades — and every piece can be made to your measurements.
          </p>

          <div className="hero-up mt-7 flex flex-wrap md:mt-9 items-center gap-x-7 gap-y-4 [animation-delay:340ms]">
            <a
              href="/shop?filter=Shimmer%20abaya"
              className="group inline-flex items-center gap-3 rounded-md bg-wine px-7 py-4 text-[10px] font-medium uppercase tracking-[0.14em] text-ivory transition-colors duration-300 hover:bg-wine-deep"
            >
              Shop the new edit
            </a>
            <a
              href="#categories"
              className="link-underline inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.14em] text-ink/70 transition-colors hover:text-wine"
            >
              Shop by category
            </a>
          </div>

          <div className="hero-up mt-12 hidden max-w-md md:block [animation-delay:400ms]">
            <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.14em] text-muted">
              Also just landed
              <span className="h-px flex-1 bg-ink/10" />
            </p>
            <div className="mt-4 flex gap-3">
              {[
                { id: "bloom-noir", name: "Bloom Noir", image: "/images/kaftan-bloom-noir.jpg" },
                { id: "jade-garden", name: "Jade Garden", image: "/images/kaftan-jade-garden.jpg" },
                { id: "cherry-blossom", name: "Cherry Blossom", image: "/images/kaftan-cherry-blossom.jpg" },
              ].map((item) => (
                <Link
                  key={item.name}
                  href={`/product/${item.id}`}
                  className="group flex-1"
                >
                  <div className="arch-small relative aspect-[3/4] overflow-hidden bg-sand">
                    <Image
                      src={item.image}
                      alt={`${item.name} printed kaftan`}
                      fill
                      sizes="140px"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.12em] text-ink/70 transition-colors group-hover:text-wine">
                    {item.name}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="hero-up mt-10 hidden max-w-md md:grid grid-cols-3 gap-5 border-t border-ink/10 pt-6 [animation-delay:480ms]">
            {[
              { value: "22K+", label: "Community" },
              { value: "Custom", label: "Sizing" },
              { value: "Dhaka", label: "Made in" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-[1.65rem] leading-none text-wine">
                  {stat.value}
                </p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[420px] md:max-w-[460px] lg:mr-4 lg:ml-auto xl:mr-10">
            <div
              aria-hidden="true"
              className="arch absolute -left-5 -top-5 h-full w-full border border-wine/25"
            />
            <div
              aria-hidden="true"
              className="absolute -right-7 bottom-24 hidden h-44 w-3 bg-gold-soft/50 lg:block"
            />

            <ShimmerShowcase />

            <Seal
              id="hero-seal"
              className="absolute -right-3 -top-10 size-[104px] sm:-right-6 sm:size-[118px] xl:-right-9"
            />
          </div>

          <p className="mt-12 hidden items-center justify-end gap-3 text-[10px] uppercase tracking-[0.14em] text-muted lg:flex">
            <span className="h-px w-10 bg-ink/20" />
            Quietly made, in small batches
          </p>
        </div>
      </div>
    </section>
  );
}
