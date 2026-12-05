"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CircleCheck, MessageCircle } from "lucide-react";
import { site } from "@/lib/site";
import { formatPrice } from "@/lib/shop";
import { LAST_ORDER_KEY, type PlacedOrder } from "./checkout-form";

function orderMessage(o: PlacedOrder) {
  return [
    `New order ${o.number}`,
    ...o.items.map(
      (i) => `• ${i.name} (${i.colour}, ${i.size}) × ${i.qty} — ${formatPrice(i.price * i.qty)}`,
    ),
    `Total: ${formatPrice(o.total)} (cash on delivery)`,
    `Name: ${o.customer.name}`,
    `Phone: ${o.customer.phone}`,
    `Address: ${o.customer.address}, ${o.customer.city}`,
    o.customer.note ? `Note: ${o.customer.note}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export function OrderConfirmation() {
  const [order, setOrder] = useState<PlacedOrder | null | undefined>(undefined);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LAST_ORDER_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from localStorage on mount
      setOrder(saved ? (JSON.parse(saved) as PlacedOrder) : null);
    } catch {
      setOrder(null);
    }
  }, []);

  if (order === undefined) return <div className="h-64" aria-busy="true" />;

  if (order === null) {
    return (
      <div className="py-12 text-center">
        <p className="font-display text-3xl text-ink">No recent order found</p>
        <Link
          href="/shop"
          className="mt-6 inline-block rounded-md bg-wine px-8 py-4 text-[10px] font-medium uppercase tracking-[0.14em] text-ivory"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  const messengerHref = `${site.messenger}?text=${encodeURIComponent(orderMessage(order))}`;

  return (
    <div>
      <div className="text-center">
        <CircleCheck className="mx-auto size-14 text-wine" strokeWidth={1.3} />
        <p className="eyebrow mt-5 justify-center text-wine">Order {order.number}</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,5vw,3.6rem)] text-ink">
          Thank you, <em className="italic text-wine">{order.customer.name.split(" ")[0]}.</em>
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink/70">
          Your order details are ready. Send them to us on Messenger and we&apos;ll
          call {order.customer.phone} to confirm delivery.
        </p>
        <a
          href={messengerHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-wine px-8 py-4 text-[10px] font-medium uppercase tracking-[0.14em] text-ivory hover:bg-wine-deep"
        >
          <MessageCircle className="size-4" />
          Send order on Messenger
        </a>
      </div>

      <div className="mt-10 rounded-lg bg-cream p-6">
        <ul className="divide-y divide-ink/10">
          {order.items.map((i) => (
            <li key={i.key} className="flex items-center gap-4 py-3">
              <div className="relative h-16 w-12 shrink-0 overflow-hidden rounded bg-sand">
                <Image src={i.image} alt="" fill sizes="48px" className="object-cover object-top" />
              </div>
              <div className="flex-1">
                <p className="text-[14px] text-ink">{i.name}</p>
                <p className="text-[11px] text-muted">
                  {i.colour} · {i.size} · Qty {i.qty}
                </p>
              </div>
              <p className="text-[14px] text-ink">{formatPrice(i.price * i.qty)}</p>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-baseline justify-between border-t border-ink/10 pt-4">
          <span className="text-[11px] uppercase tracking-[0.12em]">Total · Cash on delivery</span>
          <span className="font-display text-3xl text-ink">{formatPrice(order.total)}</span>
        </div>
        <p className="mt-4 text-[12px] text-ink/70">
          Deliver to: {order.customer.address}, {order.customer.city}
        </p>
      </div>

      <div className="mt-8 text-center">
        <Link href="/shop" className="text-[10px] uppercase tracking-[0.12em] text-wine underline-offset-4 hover:underline">
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
