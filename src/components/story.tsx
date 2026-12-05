import Image from "next/image";
import { values } from "@/lib/site";
import { ArrowUpRight, StarIcon } from "./icons";
import { Reveal } from "./reveal";

export function Story() {
  return (
    <section
      id="story"
      className="scroll-mt-28 border-y border-ink/5 bg-cream py-20 md:py-28"
      aria-labelledby="story-title"
    >
      <div className="container-luxe grid gap-16 lg:grid-cols-12 lg:gap-20">
        <Reveal className="relative lg:col-span-6">
          <div className="relative lg:sticky lg:top-28">
            <div
              aria-hidden="true"
              className="absolute -left-4 -top-4 h-full w-full border border-wine/20"
            />
            <div className="relative aspect-[4/5] overflow-hidden bg-sand">
              <Image
                src="/images/story-portrait.jpg"
                alt="A woman in a dusty rose modest dress and matching hijab, photographed outdoors in soft daylight."
                fill
                quality={90}
                sizes="(min-width: 1024px) 46vw, 92vw"
                className="object-cover object-center"
              />
            </div>

            <div className="absolute -bottom-10 -right-3 w-[42%] max-w-[210px] border-[6px] border-cream bg-ivory shadow-[0_30px_60px_-40px_rgba(42,33,30,0.6)] sm:-right-6">
              <div className="relative aspect-square">
                <Image
                  src="/images/portrait.jpg"
                  alt="Close-up portrait of a woman in a soft taupe hijab."
                  fill
                  quality={90}
                  sizes="(min-width: 1024px) 18vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="absolute -left-3 top-6 hidden bg-ivory/95 px-4 py-3 backdrop-blur sm:block">
              <p className="flex items-center gap-2 text-[8px] uppercase tracking-[0.2em] text-wine">
                <StarIcon className="size-3 text-gold" />
                Designed in Dhaka
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-6" delay={120}>
          <p className="eyebrow text-wine">Our story</p>
          <h2
            id="story-title"
            className="display mt-5 text-[clamp(2.9rem,6vw,4.6rem)] text-ink"
          >
            Modesty, without
            <br />
            <em className="italic text-wine">compromise.</em>
          </h2>

          <div className="mt-7 space-y-5 text-sm leading-[1.9] text-ink/65">
            <p>
              Hoorayeen began with a simple belief: modest dressing should feel
              like an occasion — never an afterthought. From our studio in
              Dhaka, we design pieces that honour coverage without sacrificing
              line, movement, or the quiet pleasure of getting dressed.
            </p>
            <p>
              Each silhouette can be cut to your measurements. We work closely with each client
              on length, sleeve, and finish, so the piece you receive is not
              simply your size — it is yours.
            </p>
          </div>

          <ol className="mt-9 border-y border-ink/10">
            {values.map((value, index) => (
              <li
                key={value.title}
                className="grid grid-cols-[2.25rem_1fr] gap-4 border-b border-ink/10 py-5 last:border-b-0"
              >
                <span className="pt-1 font-display text-lg text-wine/60">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl text-ink">
                    {value.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-ink/65">
                    {value.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-7 font-display text-xl italic text-wine/80">
            — The Hoorayeen atelier
          </p>

          <a
            href="#customise"
            className="link-underline mt-6 inline-flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.2em] text-ink/70 transition-colors hover:text-wine"
          >
            How customisation works
            <ArrowUpRight className="size-3.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
