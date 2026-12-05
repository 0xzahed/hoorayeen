import Image from "next/image";
import Link from "next/link";
import { shopHref } from "@/lib/shop";
import { site } from "@/lib/site";

const footerColumns = [
  {
    title: "Shop",
    links: [
      { label: "All products", href: "/shop" },
      { label: "New in", href: shopHref("New in") },
      { label: "Bestsellers", href: shopHref("Bestsellers") },
      { label: "On sale", href: shopHref("On sale") },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Contact us", href: "/contact" },
      { label: "Your cart", href: "/cart" },
      { label: "About us", href: "/about" },
    ],
  },
];
import { FacebookIcon, InstagramIcon, MapPinIcon, MessengerIcon } from "./icons";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-espresso text-ivory">
      <div className="pointer-events-none absolute -right-24 -top-24 size-[420px] rounded-full bg-wine/30 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-24 size-[380px] rounded-full bg-gold/10 blur-[120px]" />

      <div className="container-luxe relative pb-5 pt-12 md:pt-14">
        <div className="grid gap-12 grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.7fr_0.9fr]">
          <div className="col-span-2 lg:col-span-1">
            <Image
              src="/images/logo-light.png"
              alt="Hoorayeen"
              width={304}
              height={178}
              className="h-auto w-28 md:w-40"
            />
            <p className="mt-5 max-w-xs font-display text-xl leading-snug text-ivory/90 md:text-2xl">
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

          {footerColumns.map((col) => (
            <div key={col.title}>
              <p className="text-[10px] uppercase tracking-[0.14em] text-gold-soft/70">
                {col.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-ivory/65 transition-colors hover:text-ivory"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 lg:col-span-1">
            <p className="text-[10px] uppercase tracking-[0.14em] text-gold-soft/70">
              Visit
            </p>
            <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-ivory/65">
              <MapPinIcon className="mt-0.5 size-4 shrink-0 text-gold-soft" />
              {site.location}
            </p>
            <p className="mt-3 max-w-[15rem] text-sm leading-relaxed text-ivory/60">
              Free delivery all over Bangladesh · Cash on delivery
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-ivory/10 pt-5 text-[10px] uppercase tracking-[0.12em] text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© Hoorayeen. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <p>Dhaka · Bangladesh</p>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-ivory/60 transition-colors hover:text-gold-soft"
            >
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
