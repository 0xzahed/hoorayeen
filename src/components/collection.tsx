import { site } from "@/lib/site";
import { StarIcon } from "./icons";
import { Reveal } from "./reveal";
import { ShopGrid } from "./shop-grid";

export function Collection() {
  return (
    <section
      id="collection"
      className="scroll-mt-28 pb-10 pt-2 md:pb-14 md:pt-4"
      aria-labelledby="collection-title"
    >
      <div className="container-luxe">
        <Reveal className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow text-wine">Shop all</p>
            <h2
              id="collection-title"
              className="display mt-5 text-[clamp(2.9rem,6.5vw,4.9rem)] text-ink"
            >
              The full <em className="italic text-wine">collection.</em>
            </h2>
          </div>
          <div className="md:col-span-5 md:pb-2">
            <p className="max-w-sm text-sm leading-[1.85] text-ink/60">
              Pick your piece, choose a size, and order in one tap on
              Messenger. Every piece can also be made to your measurements.
            </p>
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline mt-5 inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.14em] text-wine"
            >
              See the full edit on Facebook
            </a>
          </div>
        </Reveal>

        <ShopGrid />

        <Reveal className="mt-12">
          <div className="flex flex-col gap-6 border-y border-ink/15 py-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <StarIcon className="mt-2 size-4 shrink-0 text-gold" />
              <p className="font-display text-[1.9rem] leading-tight text-ink md:text-[2.3rem]">
                Not seen here?{" "}
                <em className="italic text-wine">We make to measure.</em>
              </p>
            </div>
            <a
              href={site.messenger}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-3 text-[10px] font-medium uppercase tracking-[0.14em] text-wine"
            >
              Start a custom order
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
