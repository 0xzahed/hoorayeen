import Image from "next/image";
import { site } from "@/lib/site";
import {
  ArrowUpRight,
  FacebookIcon,
  MapPinIcon,
  MessengerIcon,
} from "./icons";
import { Reveal } from "./reveal";

export function ContactCta() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-28 overflow-hidden bg-wine py-24 text-ivory md:py-32"
      aria-labelledby="contact-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-gold/20 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-52 -left-40 size-[520px] rounded-full bg-espresso/50 blur-[140px]"
      />
      <Image
        src="/images/logo-light.png"
        alt=""
        width={304}
        height={178}
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 hidden w-[360px] -translate-y-1/2 opacity-[0.07] lg:block"
      />

      <div className="container-luxe relative">
        <div
          aria-hidden="true"
          className="absolute inset-x-6 -top-6 hidden h-px bg-ivory/15 md:block"
        />
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center text-gold-soft">
            Say hello
          </p>
          <h2
            id="contact-title"
            className="display mt-6 text-[clamp(3rem,8vw,6rem)] text-ivory"
          >
            Let’s make something
            <br />
            <em className="italic text-gold-soft">beautiful.</em>
          </h2>
          <p className="mx-auto mt-7 max-w-lg text-sm leading-[1.9] text-ivory/65">
            Custom orders, gifting, and styling questions — send us a message
            and we will take it from there.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href={site.messenger}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-ivory px-7 py-4 text-[10px] font-medium uppercase tracking-[0.2em] text-wine transition-colors duration-300 hover:bg-gold-soft sm:w-auto"
            >
              <MessengerIcon className="size-4" />
              Message on Messenger
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full border border-ivory/30 px-7 py-4 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory transition-colors duration-300 hover:border-ivory hover:bg-ivory/10 sm:w-auto"
            >
              <FacebookIcon className="size-4" />
              Visit our Facebook
            </a>
          </div>

          <p className="mt-8 flex items-center justify-center gap-2 text-[9px] uppercase tracking-[0.2em] text-ivory/60">
            <MapPinIcon className="size-3.5 text-gold-soft" />
            {site.location} · Custom orders welcome
          </p>
        </Reveal>
      </div>
    </section>
  );
}
