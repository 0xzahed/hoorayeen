import Image from "next/image";
import { site } from "@/lib/site";
import { ArrowUpRight, InstagramIcon } from "./icons";
import { Reveal } from "./reveal";

const stats = [
  { value: "22K+", label: "Community on Facebook" },
  { value: "3.5K+", label: "Talking about us" },
  { value: "Dhaka", label: "Where it is made" },
];

export function Community() {
  return (
    <section
      id="community"
      className="scroll-mt-28 border-y border-ink/5 bg-cream py-20 md:py-28"
      aria-labelledby="community-title"
    >
      <div className="container-luxe grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-20">
        <Reveal className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-[520px] lg:mx-0">
            <div
              aria-hidden="true"
              className="absolute -left-4 top-6 h-full w-full border border-wine/20"
            />
            <div className="relative aspect-[4/5] overflow-hidden bg-sand">
              <Image
                src="/images/community.jpg"
                alt="Four women in warm-toned modest dresses and hijabs, standing together in golden evening light."
                fill
                quality={90}
                sizes="(min-width: 1024px) 46vw, 92vw"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-espresso/35 via-transparent to-transparent"
              />
            </div>

            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group absolute -bottom-6 left-4 right-4 flex items-center gap-3.5 bg-ivory/95 p-4 shadow-[0_26px_55px_-36px_rgba(42,33,30,0.65)] backdrop-blur sm:left-8 sm:right-auto sm:w-[280px]"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-wine text-ivory">
                <InstagramIcon className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[8px] uppercase tracking-[0.2em] text-wine/70">
                  Follow along
                </span>
                <span className="mt-0.5 block font-display text-xl leading-none text-ink">
                  @hoorayeen_
                </span>
              </span>
              <ArrowUpRight className="size-4 shrink-0 text-wine transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-6" delay={120}>
          <p className="eyebrow text-wine">Community</p>
          <h2
            id="community-title"
            className="display mt-5 text-[clamp(2.9rem,6vw,4.6rem)] text-ink"
          >
            A shared idea
            <br />
            of <em className="italic text-wine">elegance.</em>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-[1.9] text-ink/65">
            Over twenty-two thousand women follow Hoorayeen for new pieces,
            styling notes, and the quiet joy of modest dressing. We read every
            message — and we would love to hear from you.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-5 border-y border-ink/10 py-7">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-[clamp(1.8rem,4vw,2.6rem)] leading-none text-wine">
                  {stat.value}
                </p>
                <p className="mt-2 max-w-[11ch] text-[8px] uppercase leading-relaxed tracking-[0.16em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full border border-wine/30 px-6 py-3.5 text-[10px] font-medium uppercase tracking-[0.2em] text-wine transition-colors duration-300 hover:border-wine hover:bg-wine hover:text-ivory"
            >
              <InstagramIcon className="size-4" />
              Follow the journal
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-[9px] font-medium uppercase tracking-[0.2em] text-ink/60 transition-colors hover:text-wine"
            >
              Join us on Facebook
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
