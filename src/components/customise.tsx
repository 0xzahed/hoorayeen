import Image from "next/image";
import { customSteps, site } from "@/lib/site";
import { ArrowUpRight } from "./icons";
import { Reveal } from "./reveal";

export function Customise() {
  return (
    <section
      id="customise"
      className="relative scroll-mt-28 overflow-hidden bg-espresso py-20 text-ivory md:py-28"
      aria-labelledby="customise-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 size-[480px] rounded-full bg-wine/40 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 size-[420px] rounded-full bg-gold/10 blur-[130px]"
      />

      <div className="container-luxe relative grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto max-w-[440px] lg:mx-0">
            <div className="arch relative aspect-[3/4] overflow-hidden bg-wine-deep">
              <Image
                src="/images/fabric-swatches.jpg"
                alt="Fabric swatches, sketches, and trimmings arranged on an atelier table."
                fill
                quality={90}
                sizes="(min-width: 1024px) 36vw, 92vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/5 to-transparent"
              />
              <div className="absolute inset-x-5 bottom-5 border border-ivory/20 bg-espresso/55 p-4 backdrop-blur-md">
                <p className="font-display text-xl italic leading-snug text-ivory/95">
                  “Your piece begins with your measurements.”
                </p>
                <p className="mt-2 text-[8px] uppercase tracking-[0.22em] text-gold-soft/80">
                  The Hoorayeen atelier
                </p>
              </div>
            </div>
            <div
              aria-hidden="true"
              className="arch absolute -bottom-4 -right-4 -z-10 h-full w-full border border-gold/25"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow text-gold-soft">Made to measure</p>
            <h2
              id="customise-title"
              className="display mt-5 text-[clamp(2.8rem,6vw,4.7rem)] text-ivory"
            >
              Made for you,
              <br />
              <em className="italic text-gold-soft">down to the stitch.</em>
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-[1.9] text-ivory/60">
              Choose a piece from the edit or bring us an idea. We will guide
              you through fabric, fit, and finish — then make it yours, one
              measurement at a time.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {customSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 90}>
                <div className="border-t border-ivory/15 pt-5">
                  <p className="font-display text-sm text-gold-soft">
                    {step.number}
                  </p>
                  <h3 className="mt-3 font-display text-[1.45rem] leading-tight text-ivory">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-ivory/55">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href={site.messenger}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-ivory px-6 py-4 text-[10px] font-medium uppercase tracking-[0.2em] text-wine transition-colors duration-300 hover:bg-gold-soft"
            >
              Start your custom piece
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <p className="text-[9px] uppercase tracking-[0.18em] text-ivory/60">
              Sleeves · Length · Pockets · Finish
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
