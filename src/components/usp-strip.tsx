import { Banknote, RefreshCcw, Ruler, Truck } from "lucide-react";

// NOTE: the exchange line is a PLACEHOLDER policy — confirm before launch.
const usps = [
  { icon: Truck, title: "Free delivery", body: "All over Bangladesh" },
  { icon: Banknote, title: "Cash on delivery", body: "Pay when it arrives" },
  { icon: Ruler, title: "Custom sizing", body: "Made to your measurements" },
  { icon: RefreshCcw, title: "Easy exchange", body: "Within 3 days, unworn" },
];

export function UspStrip() {
  return (
    <section aria-label="Why shop with us" className="border-y border-ink/10 bg-cream">
      <ul className="container-luxe flex snap-x gap-6 overflow-x-auto py-4 [scrollbar-width:none] md:grid md:grid-cols-4 md:gap-4 md:overflow-visible md:py-6 [&::-webkit-scrollbar]:hidden">
        {usps.map(({ icon: Icon, title, body }) => (
          <li key={title} className="flex shrink-0 snap-start items-center gap-3">
            <span className="grid size-9 shrink-0 md:size-10 place-items-center rounded-md bg-ivory text-wine ring-1 ring-ink/10">
              <Icon className="size-5" strokeWidth={1.5} />
            </span>
            <span className="min-w-0">
              <span className="block whitespace-nowrap text-[13px] font-semibold leading-tight text-ink">{title}</span>
              <span className="block whitespace-nowrap text-[11px] leading-tight text-muted">{body}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
