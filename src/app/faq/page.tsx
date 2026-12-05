import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Ordering, delivery, payment, sizing and exchanges at Hoorayeen.",
  alternates: { canonical: "/faq" },
};

// NOTE: PLACEHOLDER policy answers — confirm delivery times, payment
// options and the exchange policy before launch.
const faqs = [
  {
    group: "Ordering",
    items: [
      { q: "How do I place an order?", a: "Choose a piece, pick your colour and size, add it to your cart and check out. We'll contact you to confirm." },
      { q: "Can I order a custom size?", a: "Yes. Select “Custom” as the size and add your measurements in the order note, or we'll contact you to take them." },
    ],
  },
  {
    group: "Delivery & payment",
    items: [
      { q: "Is delivery free?", a: "Yes — delivery is free all over Bangladesh." },
      { q: "How long does delivery take?", a: "Ready sizes usually arrive within 2–5 days. Custom pieces take longer as they are made to order." },
      { q: "How can I pay?", a: "Cash on delivery — you pay when your order arrives." },
    ],
  },
  {
    group: "Exchanges",
    items: [
      { q: "Can I exchange an item?", a: "Unworn ready-size pieces can be exchanged within 3 days of delivery. Custom-made pieces can't be exchanged." },
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
        eyebrow="Help"
        title={
          <>
            Frequently asked <em className="italic text-wine">questions.</em>
          </>
        }
      />
      <section className="py-10 md:py-14">
        <div className="container-luxe max-w-3xl space-y-10">
          {faqs.map((g) => (
            <div key={g.group}>
              <h2 className="font-display text-3xl text-ink">{g.group}</h2>
              <div className="mt-3">
                {g.items.map((f) => (
                  <details key={f.q} className="group border-b border-ink/10 py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] text-ink [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <ChevronDown className="size-4 shrink-0 text-muted transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 text-[14px] leading-relaxed text-ink/70">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
          <p className="text-[14px] text-ink/70">
            Still have a question?{" "}
            <Link href="/contact" className="text-wine underline underline-offset-4">
              Contact us
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
