import Image from "next/image";
import { products, site } from "@/lib/site";
import { ArrowUpRight, StarIcon } from "./icons";
import { Reveal } from "./reveal";

const edit = products.slice(0, 3);

export function Collection() {
  return (
    <section
      id="collection"
      className="scroll-mt-28 py-20 md:py-28"
      aria-labelledby="collection-title"
    >
      <div className="container-luxe">
        <Reveal className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow text-wine">The edit</p>
            <h2
              id="collection-title"
              className="display mt-5 text-[clamp(2.9rem,6.5vw,4.9rem)] text-ink"
            >
              Pieces to <em className="italic text-wine">live in.</em>
            </h2>
          </div>
          <div className="md:col-span-5 md:pb-2">
            <p className="max-w-sm text-sm leading-[1.85] text-ink/60">
              A small, considered collection — each piece made with care, finished
              by hand, and made to move with you.
            </p>
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline mt-5 inline-flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.2em] text-wine"
            >
              See the full edit on Facebook
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {edit.map((product, index) => (
            <Reveal
              key={product.name}
              delay={index * 100}
              className={
                index === 1 ? "lg:mt-16" : index === 2 ? "lg:mt-32" : ""
              }
            >
              <article className="group">
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                  aria-label={`${product.name} — view on Facebook`}
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-cream">
                    <Image
                      src={product.image}
                      alt={product.alt}
                      fill
                      quality={90}
                      sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
                      className="object-cover mix-blend-multiply transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-espresso/0 transition-colors duration-500 group-hover:bg-espresso/10"
                    />
                    <span className="absolute left-4 top-4 bg-ivory/95 px-3 py-1.5 text-[8px] font-medium uppercase tracking-[0.2em] text-wine backdrop-blur">
                      {product.tag}
                    </span>
                    <span className="absolute bottom-4 right-4 grid size-10 translate-y-2 place-items-center rounded-full bg-ivory text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>

                  <div className="mt-5 flex items-start justify-between gap-4 border-t border-ink/15 pt-4">
                    <div>
                      <h3 className="font-display text-[1.7rem] leading-none text-ink transition-colors duration-300 group-hover:text-wine">
                        {product.name}
                      </h3>
                      <p className="mt-2.5 max-w-[26ch] text-[12.5px] leading-relaxed text-ink/65">
                        {product.description}
                      </p>
                    </div>
                    <p className="shrink-0 pt-1 text-right text-[8px] uppercase leading-relaxed tracking-[0.16em] text-muted">
                      {product.meta}
                    </p>
                  </div>
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20">
          <div className="flex flex-col gap-6 border-y border-ink/15 py-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <StarIcon className="mt-2 size-4 shrink-0 text-gold" />
              <p className="font-display text-[1.9rem] leading-tight text-ink md:text-[2.3rem]">
                Not seen here?{" "}
                <em className="italic text-wine">We make to measure.</em>
              </p>
            </div>
            <a
              href="#customise"
              className="group inline-flex shrink-0 items-center gap-3 text-[9px] font-medium uppercase tracking-[0.2em] text-wine"
            >
              Start a custom order
              <span className="grid size-10 place-items-center rounded-full border border-wine/25 transition-colors duration-300 group-hover:border-wine group-hover:bg-wine group-hover:text-ivory">
                <ArrowUpRight className="size-4" />
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
