import Image from "next/image";
import { nav, site } from "@/lib/site";
import {
  ArrowUpRight,
  FacebookIcon,
  InstagramIcon,
  MapPinIcon,
  MessengerIcon,
} from "./icons";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-espresso text-ivory">
      <div className="pointer-events-none absolute -right-24 -top-24 size-[420px] rounded-full bg-wine/30 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-24 size-[380px] rounded-full bg-gold/10 blur-[120px]" />

      <div className="container-luxe relative py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr_0.7fr_0.9fr]">
          <div>
            <Image
              src="/images/logo-light.png"
              alt="Hoorayeen"
              width={304}
              height={178}
              className="h-auto w-40"
            />
            <p className="mt-6 max-w-xs font-display text-2xl leading-snug text-ivory/90">
              Elegance in modesty, made with care in Dhaka.
            </p>
            <div className="mt-7 flex items-center gap-3">
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hoorayeen on Facebook"
                className="grid size-10 place-items-center rounded-full border border-ivory/15 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
              >
                <FacebookIcon className="size-4" />
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hoorayeen on Instagram"
                className="grid size-10 place-items-center rounded-full border border-ivory/15 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
              >
                <InstagramIcon className="size-4" />
              </a>
              <a
                href={site.messenger}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Hoorayeen on Messenger"
                className="grid size-10 place-items-center rounded-full border border-ivory/15 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
              >
                <MessengerIcon className="size-4" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-[9px] uppercase tracking-[0.24em] text-gold-soft/70">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-ivory/65 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[9px] uppercase tracking-[0.24em] text-gold-soft/70">
              Connect
            </p>
            <ul className="mt-5 space-y-3 text-sm text-ivory/65">
              <li>
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-ivory"
                >
                  Facebook
                  <ArrowUpRight className="size-3" />
                </a>
              </li>
              <li>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-ivory"
                >
                  Instagram
                  <ArrowUpRight className="size-3" />
                </a>
              </li>
              <li>
                <a
                  href={site.messenger}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-ivory"
                >
                  Messenger
                  <ArrowUpRight className="size-3" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[9px] uppercase tracking-[0.24em] text-gold-soft/70">
              Visit
            </p>
            <p className="mt-5 flex items-start gap-2 text-sm leading-relaxed text-ivory/65">
              <MapPinIcon className="mt-0.5 size-4 shrink-0 text-gold-soft" />
              Dhaka, Bangladesh
            </p>
            <p className="mt-3 max-w-[15rem] text-sm leading-relaxed text-ivory/60">
              Orders, custom fits, and gifting enquiries are handled through
              Facebook and Instagram.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-ivory/10 pt-7 text-[9px] uppercase tracking-[0.18em] text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© Hoorayeen. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <p>Dhaka · Bangladesh</p>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-ivory/60 transition-colors hover:text-gold-soft"
            >
              Back to top
              <ArrowUpRight className="size-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
