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

      <div className="container-luxe relative grid gap-10 py-10 md:py-12 lg:grid-cols-12 lg:items-center">
        <div className="flex items-center gap-6 lg:col-span-7">
          <span className="grid size-20 shrink-0 place-items-center rounded-full border border-gold-soft/40 bg-ivory/5 text-gold-soft md:size-24">
            <TruckIcon className="size-11 md:size-12" />
          </span>
          <div>
            <p className="eyebrow text-gold-soft">On every order</p>
            <h2 className="display mt-3 text-[clamp(2.4rem,5.5vw,4rem)] text-ivory">
              Free <em className="italic text-gold-soft">delivery</em>
            </h2>
            <p className="mt-2 text-[13px] text-ivory/70">
              All over Bangladesh — straight to your door.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ul className="grid grid-cols-3 gap-4 border-t border-ivory/15 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            {perks.map(({ icon: Icon, title, body }) => (
              <li key={title}>
                <Icon className="size-4 text-gold-soft" />
                <p className="mt-3 font-display text-lg leading-tight text-ivory">{title}</p>
                <p className="mt-1 text-[10px] leading-snug text-ivory/60">{body}</p>
              </li>
            ))}
          </ul>
          <Link
            href="/shop"
            className="group mt-8 inline-flex items-center gap-3 rounded-md bg-ivory px-6 py-3.5 text-[10px] font-medium uppercase tracking-[0.14em] text-wine transition-colors hover:bg-gold-soft"
          >
            Shop now
          </Link>
        </div>
      </div>
    </section>
  );
}
