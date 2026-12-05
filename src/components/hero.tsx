import Image from "next/image";
import { site } from "@/lib/site";
import { ArrowDown, ArrowUpRight } from "./icons";
import { Seal } from "./seal";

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

      <div className="container-luxe relative grid gap-16 pb-20 pt-12 md:pt-16 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-28 lg:pt-20">
        <div className="relative z-10 lg:col-span-6">
          <p className="eyebrow hero-up text-wine">Dhaka · Modest wear</p>

          <h1 className="display hero-up mt-7 text-[clamp(3.7rem,10.5vw,7.4rem)] text-ink [animation-delay:120ms]">
            Elegance
            <br />
            in <em className="italic text-wine">modesty.</em>
          </h1>

          <p className="hero-up mt-8 max-w-md text-[15px] leading-[1.85] text-ink/65 [animation-delay:240ms]">
            Considered silhouettes, made-to-measure finishes, and keepsake
            gifts — designed in Dhaka for the moments that matter.
          </p>

          <div className="hero-up mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 [animation-delay:340ms]">
            <a
              href="#collection"
              className="group inline-flex items-center gap-3 rounded-full bg-wine px-7 py-4 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory transition-colors duration-300 hover:bg-wine-deep"
            >
              Explore the collection
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#story"
              className="link-underline inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-ink/70 transition-colors hover:text-wine"
            >
              Our story
              <ArrowDown className="size-3.5" />
            </a>
          </div>

          <div className="hero-up mt-14 grid max-w-md grid-cols-3 gap-5 border-t border-ink/10 pt-6 [animation-delay:440ms]">
            {[
              { value: "22K+", label: "Community" },
              { value: "Custom", label: "Sizing" },
              { value: "Dhaka", label: "Made in" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-[1.65rem] leading-none text-wine">
                  {stat.value}
                </p>
                <p className="mt-2 text-[8px] uppercase tracking-[0.2em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative mx-auto w-full max-w-[420px] sm:max-w-[460px] lg:mr-4 lg:ml-auto xl:mr-10">
            <div
              aria-hidden="true"
              className="arch absolute -left-5 -top-5 h-full w-full border border-wine/25"
            />
            <div
              aria-hidden="true"
              className="absolute -right-7 bottom-24 hidden h-44 w-3 bg-gold-soft/50 lg:block"
            />

            <div className="hero-image-in arch relative aspect-[10/16] overflow-hidden bg-cream">
              <Image
                src="/images/azure-abaya.jpg"
                alt="The Azure Abaya — a light blue shimmer abaya with a matching hijab, displayed on a mannequin."
                fill
                priority
                quality={90}
                sizes="(min-width: 1024px) 36vw, 92vw"
                className="object-cover object-[center_38%]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-espresso/25 via-transparent to-transparent"
              />
              <p className="absolute inset-x-0 bottom-0 p-5 text-right text-[8px] uppercase tracking-[0.26em] text-ivory/85">
                The signature edit — 01
              </p>
            </div>

            <a
              href="#collection"
              className="group absolute -bottom-7 -left-4 w-[228px] bg-ivory p-5 shadow-[0_30px_60px_-38px_rgba(42,33,30,0.65)] transition-transform duration-500 hover:-translate-y-1 sm:-left-8 sm:w-[248px]"
            >
              <p className="text-[8px] uppercase tracking-[0.24em] text-wine/70">
                The signature
              </p>
              <p className="mt-2 font-display text-[1.65rem] leading-none text-ink">
                Azure Abaya
              </p>
              <p className="mt-2.5 flex items-center justify-between text-[9px] uppercase tracking-[0.16em] text-muted">
                Discover the piece
                <ArrowUpRight className="size-3.5 text-wine transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </p>
            </a>

            <Seal
              id="hero-seal"
              className="absolute -right-3 -top-10 size-[104px] sm:-right-6 sm:size-[118px] xl:-right-9"
            />
          </div>

          <p className="mt-16 hidden items-center justify-end gap-3 text-[8px] uppercase tracking-[0.24em] text-muted lg:flex">
            <span className="h-px w-10 bg-ink/20" />
            Quietly made, in small batches
          </p>
        </div>
      </div>

      <a
        href={site.facebook}
        target="_blank"
        rel="noopener noreferrer"
        className="sr-only"
      >
        Order from Hoorayeen on Facebook
      </a>
    </section>
  );
}
