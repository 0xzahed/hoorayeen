import Link from "next/link";
import { MessengerIcon, StarIcon } from "./icons";

function TruckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 12h24v20H4zM28 19h8l6 7v6h-14z" />
      <circle cx="12" cy="34" r="4" fill="var(--color-wine)" />
      <circle cx="35" cy="34" r="4" fill="var(--color-wine)" />
      <path d="M9 18h10M9 23h6" />
    </svg>
  );
}

const perks = [
  { icon: StarIcon, title: "Custom sizing", body: "Every piece, cut to you" },
  { icon: MessengerIcon, title: "One-tap ordering", body: "Order on Messenger" },
  { icon: StarIcon, title: "Made in Dhaka", body: "Small batches, with care" },
];

export function DeliveryBanner() {
  return (
    <section aria-label="Free delivery" className="relative overflow-hidden bg-wine text-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 size-[420px] rounded-full bg-gold/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 size-[300px] rounded-full bg-wine-deep blur-[90px]"
      />

      <div className="container-luxe relative grid gap-6 py-8 md:gap-10 md:py-12 lg:grid-cols-12 lg:items-center">
        <div className="flex items-center gap-4 md:gap-6 lg:col-span-7">
          <span className="grid size-14 shrink-0 place-items-center rounded-full border border-gold-soft/40 bg-ivory/5 text-gold-soft md:size-24">
            <TruckIcon className="size-8 md:size-12" />
          </span>
          <div className="min-w-0">
            <p className="eyebrow text-gold-soft">On every order</p>
            <h2 className="display mt-1.5 text-[clamp(1.9rem,5.5vw,4rem)] text-ivory md:mt-3">
              Free <em className="italic text-gold-soft">delivery</em>
            </h2>
            <p className="mt-1.5 text-[12px] text-ivory/70 md:mt-2 md:text-[13px]">
              All over Bangladesh, straight to your door.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ul className="grid grid-cols-3 gap-2 lg:gap-4 lg:border-l lg:border-ivory/15 lg:pl-10">
            {perks.map(({ icon: Icon, title, body }) => (
              <li
                key={title}
                className="flex flex-col items-center rounded-lg bg-ivory/[0.06] px-2 py-3 text-center ring-1 ring-inset ring-ivory/10 lg:items-start lg:bg-transparent lg:p-0 lg:text-left lg:ring-0"
              >
                <Icon className="size-4 text-gold-soft" />
                <p className="mt-2 font-display text-[15px] leading-tight text-ivory lg:mt-3 lg:text-lg">
                  {title}
                </p>
                <p className="mt-1 text-[10px] leading-snug text-ivory/60">{body}</p>
              </li>
            ))}
          </ul>
          <Link
            href="/shop"
            className="mt-5 flex h-11 w-full items-center justify-center rounded-md bg-ivory px-6 text-[11px] font-medium uppercase tracking-[0.12em] text-wine transition-colors hover:bg-gold-soft sm:inline-flex sm:w-auto lg:mt-8"
          >
            Shop now
          </Link>
        </div>
      </div>
    </section>
  );
}
