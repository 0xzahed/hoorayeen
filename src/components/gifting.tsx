import Image from "next/image";
import { site } from "@/lib/site";
import { ArrowUpRight, StarIcon } from "./icons";
import { Reveal } from "./reveal";

const occasions = [
  "Eid mornings and Ramadan evenings",
  "Weddings, walima, and mehendi nights",
  "New homes, new chapters, new beginnings",
  "A thank-you, big or small",
];

export function Gifting() {
  return (
    <section
      id="gifting"
      className="scroll-mt-28 py-20 md:py-28"
      aria-labelledby="gifting-title"
    >
      <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
        <Reveal className="lg:col-span-7">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -right-4 -top-4 h-full w-full border border-gold/40"
            />
            <div className="relative aspect-[4/3] overflow-hidden bg-cream sm:aspect-[16/10]">
              <Image
                src="/images/gift-box.jpg"
                alt="A cream Hoorayeen gift box filled with a deep red robe, towel, perfume, prayer beads, and flowers."
                fill
                quality={90}
                sizes="(min-width: 1024px) 55vw, 92vw"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-tr from-espresso/20 via-transparent to-transparent"
              />
            </div>
            <div className="absolute -bottom-6 left-5 flex items-center gap-3 bg-ivory px-4 py-3 shadow-[0_24px_50px_-34px_rgba(42,33,30,0.6)] sm:left-8">
              <span className="grid size-9 place-items-center rounded-full bg-wine text-ivory">
                <StarIcon className="size-3.5" />
              </span>
              <div>
                <p className="text-[8px] uppercase tracking-[0.2em] text-wine/70">
                  Gift-ready
                </p>
                <p className="font-display text-lg leading-tight text-ink">
                  Wrapped, ribboned, ready.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-5" delay={120}>
          <p className="eyebrow text-wine">Gifting</p>
          <h2
            id="gifting-title"
            className="display mt-5 text-[clamp(2.9rem,6vw,4.6rem)] text-ink"
          >
            For the ones
            <br />
            <em className="italic text-wine">you love.</em>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-[1.9] text-ink/65">
            A Hoorayeen gift box is a small ceremony of its own — a beautifully
            made piece, wrapped with intention, and sent with a note in your
            words.
          </p>

          <ul className="mt-8 space-y-3.5 border-y border-ink/10 py-6">
            {occasions.map((occasion) => (
              <li key={occasion} className="flex items-start gap-3">
                <StarIcon className="mt-1 size-3 shrink-0 text-gold" />
                <span className="text-[13px] leading-relaxed text-ink/65">
                  {occasion}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-wine px-6 py-4 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory transition-colors duration-300 hover:bg-wine-deep"
            >
              Create a gift box
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <p className="text-[9px] uppercase tracking-[0.16em] text-muted">
              Personal notes included
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
