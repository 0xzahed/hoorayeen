"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";
import {
  ArrowUpRight,
  CloseIcon,
  FacebookIcon,
  InstagramIcon,
  MenuIcon,
  StarIcon,
} from "./icons";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previous = document.activeElement as HTMLElement | null;
    const firstLink = menuRef.current?.querySelector<HTMLElement>("a");
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => firstLink?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !menuRef.current) return;

      const focusable = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      previous?.focus?.();
    };
  }, [open]);

  return (
    <>
      <div className="bg-wine text-ivory">
        <div className="container-luxe flex min-h-9 items-center justify-center gap-3 py-2 text-center text-[9px] font-medium uppercase tracking-[0.22em] sm:text-[10px]">
          <span className="hidden h-1 w-1 rounded-full bg-gold-soft sm:block" />
          <span>Made with care in Dhaka</span>
          <span className="h-1 w-1 rounded-full bg-gold-soft" />
          <span className="hidden sm:inline">Custom sizing available</span>
          <span className="hidden h-1 w-1 rounded-full bg-gold-soft sm:block" />
          <a
            href={site.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 underline-offset-4 hover:underline md:inline-flex"
          >
            Order on Facebook
            <ArrowUpRight className="size-3" />
          </a>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-all duration-500 ${
          scrolled
            ? "border-ink/10 bg-ivory/95 shadow-[0_18px_40px_-34px_rgba(42,33,30,0.55)]"
            : "border-ink/5 bg-ivory/85"
        }`}
      >
        <div className="container-luxe flex h-[74px] items-center justify-between gap-6 md:h-[84px]">
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label="Hoorayeen home"
          >
            <Image
              src="/images/logo-mark.png"
              alt=""
              width={272}
              height={133}
              className="h-9 w-auto transition-transform duration-500 group-hover:scale-[1.03] md:h-10"
              priority
            />
            <span className="block font-display text-[15px] font-medium uppercase leading-none tracking-[0.2em] text-wine sm:text-[19px] sm:tracking-[0.24em]">
              Hoorayeen
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.2em] text-ink/65 transition-colors duration-300 hover:text-wine"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-wine px-5 py-3 text-[9px] font-medium uppercase tracking-[0.18em] text-ivory transition-colors duration-300 hover:bg-wine-deep md:inline-flex lg:hidden xl:inline-flex"
            >
              <FacebookIcon className="size-3.5" />
              Order on Facebook
              <ArrowUpRight className="size-3" />
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid size-11 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:border-wine hover:text-wine lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <MenuIcon className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        data-open={open}
        className="mobile-menu fixed inset-0 z-[70] bg-ivory lg:hidden"
        aria-hidden={!open}
      >
        <div className="mobile-menu-panel flex h-full flex-col">
          <div className="container-luxe flex h-[84px] shrink-0 items-center justify-between border-b border-ink/10">
            <Link
              href="/"
              className="flex items-center gap-3"
              onClick={() => setOpen(false)}
              aria-label="Hoorayeen home"
            >
              <Image
                src="/images/logo-mark.png"
                alt=""
                width={272}
                height={133}
                className="h-9 w-auto"
              />
              <span className="font-display text-lg uppercase tracking-[0.22em] text-wine">
                Hoorayeen
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid size-11 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:border-wine hover:text-wine"
              aria-label="Close menu"
            >
              <CloseIcon className="size-5" />
            </button>
          </div>

          <div className="container-luxe flex flex-1 flex-col justify-between overflow-y-auto py-10">
            <nav aria-label="Mobile" className="flex flex-col">
              {nav.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline justify-between border-b border-ink/10 py-4"
                >
                  <span className="font-display text-[clamp(2.2rem,7vw,3.5rem)] leading-none text-ink transition-colors group-hover:text-wine">
                    {item.label}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-muted">
                    0{index + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div className="mt-12 flex flex-col gap-6">
              <a
                href={site.messenger}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-full bg-wine px-6 py-4 text-[10px] uppercase tracking-[0.2em] text-ivory"
              >
                Start a conversation
                <ArrowUpRight className="size-4" />
              </a>
              <div className="flex items-center justify-between border-t border-ink/10 pt-6">
                <div className="flex items-center gap-5 text-ink/70">
                  <a
                    href={site.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Hoorayeen on Facebook"
                    className="transition-colors hover:text-wine"
                  >
                    <FacebookIcon className="size-5" />
                  </a>
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Hoorayeen on Instagram"
                    className="transition-colors hover:text-wine"
                  >
                    <InstagramIcon className="size-5" />
                  </a>
                </div>
                <p className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-muted">
                  <StarIcon className="size-3 text-gold" />
                  Dhaka, Bangladesh
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
