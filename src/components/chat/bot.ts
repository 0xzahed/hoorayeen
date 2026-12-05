// Rule-based shop assistant. No AI service: it matches keywords (English
// and Banglish) to the shop's own FAQ answers and products.
// NOTE: answers mirror the PLACEHOLDER policies on /faq; keep them in sync.

import {
  discountOf,
  formatPrice,
  shopHref,
  shopProducts,
  type ShopProduct,
} from "@/lib/shop";

export type BotLink = { label: string; href: string; external?: boolean };

export type BotReply = {
  text: string;
  links?: BotLink[];
  products?: ShopProduct[];
};

export type Topic =
  "delivery" | "payment" | "size" | "exchange" | "order" | "sale" | "human";

export const quickTopics: { topic: Topic; label: string }[] = [
  { topic: "delivery", label: "Delivery" },
  { topic: "payment", label: "Payment" },
  { topic: "size", label: "Sizes & custom" },
  { topic: "sale", label: "Offers" },
  { topic: "exchange", label: "Exchange" },
  { topic: "order", label: "My order" },
  { topic: "human", label: "Talk to a person" },
];

const keywords: Record<Exclude<Topic, "order" | "human">, RegExp> = {
  delivery:
    /deliver|shipping|ship\b|courier|kobe pab|koto din|kotodin|pathan|pouch|charge/i,
  payment: /pay|cash|cod|bkash|nagad|rocket|card|taka dib|dam dibo|advance/i,
  size: /size|measure|fit|custom|mape|lomba|length|chest|tailor|banie|baniye/i,
  exchange: /exchange|return|refund|change kor|bodla|ferot|replace/i,
  sale: /sale|offer|discount|deal|cheap|kom dam|chhar|chaar|flash/i,
};

const orderWords = /order|track|status|amar order|kothay|confirm/i;
const humanWords =
  /human|person|agent|manush|call|phone|number|whatsapp|messenger|kotha/i;
const greetWords = /^(hi|hello|hey|salam|assalam|asalam|hlw|hii+)\b/i;
const thanksWords = /thank|thanks|dhonnobad|dhonnobaad|ok\b|okay/i;
const priceWords = /price|dam|koto|cost|taka/i;

export function topicReply(topic: Topic, messengerHref: string): BotReply {
  switch (topic) {
    case "delivery":
      return {
        text: "Delivery is free all over Bangladesh. Ready sizes usually arrive in 2–5 days; custom pieces take a little longer because they are made for you.",
        links: [{ label: "Delivery & FAQ", href: "/faq" }],
      };
    case "payment":
      return {
        text: "We take cash on delivery, so you pay when your order arrives. No advance payment is needed.",
        links: [{ label: "Shop now", href: "/shop" }],
      };
    case "size":
      return {
        text: "Sizes run S, M, L and XL. Choose “Custom” and add your measurements in the order note, or we'll contact you to take them. Every piece can be made to measure.",
        links: [
          { label: "Shop all", href: "/shop" },
          { label: "Made to measure", href: "/about#customise" },
        ],
      };
    case "exchange":
      return {
        text: "Unworn ready-size pieces can be exchanged within 3 days of delivery. Custom-made pieces can't be exchanged.",
        links: [{ label: "Read the FAQ", href: "/faq" }],
      };
    case "sale": {
      const onSale = shopProducts
        .filter((p) => p.compareAt)
        .sort((a, b) => discountOf(b) - discountOf(a));
      return {
        text: `${onSale.length} pieces are on sale right now, up to ${discountOf(onSale[0])}% off. Here are the best deals:`,
        products: onSale.slice(0, 3),
        links: [{ label: "See all offers", href: "/sale" }],
      };
    }
    case "order":
      return orderReply(messengerHref);
    case "human":
      return {
        text: "Our team replies on Messenger. Tap below to chat with a person.",
        links: [
          { label: "Open Messenger", href: messengerHref, external: true },
        ],
      };
  }
}

function orderReply(messengerHref: string): BotReply {
  let number: string | null = null;
  try {
    const saved = window.localStorage.getItem("hoorayeen-last-order");
    if (saved)
      number = (JSON.parse(saved) as { number?: string }).number ?? null;
  } catch {
    number = null;
  }
  if (number) {
    return {
      text: `Your last order is ${number}. Send us the order number on Messenger and we'll tell you where it is.`,
      links: [
        {
          label: `Ask about ${number}`,
          href: `${messengerHref}?text=${encodeURIComponent(`Hi! Can you tell me the status of order ${number}?`)}`,
          external: true,
        },
      ],
    };
  }
  return {
    text: "I couldn't find an order on this device. If you ordered on another phone, send us your name and phone number on Messenger and we'll check.",
    links: [{ label: "Open Messenger", href: messengerHref, external: true }],
  };
}

function findProducts(text: string) {
  const q = text.toLowerCase();
  // A full product name wins ("navy check" -> just Navy Check).
  const exact = shopProducts.filter((p) => q.includes(p.name.toLowerCase()));
  if (exact.length > 0) return exact;

  // Otherwise rank by how many of the product's words appear in the text,
  // and keep only the best-scoring pieces.
  const scored = shopProducts
    .map((p) => {
      const words = new Set(
        [p.name, p.category, ...p.colours.map((c) => c.name)]
          .join(" ")
          .toLowerCase()
          .split(/[^a-z]+/)
          .filter((w) => w.length > 3),
      );
      let score = 0;
      for (const w of words) if (q.includes(w)) score += 1;
      return { p, score };
    })
    .filter((x) => x.score > 0);
  const best = Math.max(0, ...scored.map((x) => x.score));
  return scored.filter((x) => x.score === best).map((x) => x.p);
}

export function replyTo(input: string, messengerHref: string): BotReply {
  const text = input.trim();

  const products = findProducts(text);
  if (products.length > 0) {
    const first = products[0];
    return {
      text:
        products.length === 1
          ? `${first.name} is ${formatPrice(first.price)}${first.compareAt ? `, down from ${formatPrice(first.compareAt)}` : ""}. Free delivery and cash on delivery.`
          : `I found ${products.length} pieces for that:`,
      products: products.slice(0, 3),
      links:
        products.length > 3
          ? [
              {
                label: `See all ${products.length}`,
                href: shopHref(first.category),
              },
            ]
          : undefined,
    };
  }

  for (const [topic, re] of Object.entries(keywords) as [Topic, RegExp][]) {
    if (re.test(text)) return topicReply(topic, messengerHref);
  }
  if (orderWords.test(text)) return topicReply("order", messengerHref);
  if (humanWords.test(text)) return topicReply("human", messengerHref);
  if (priceWords.test(text)) {
    const prices = shopProducts.map((p) => p.price);
    return {
      text: `Our pieces range from ${formatPrice(Math.min(...prices))} to ${formatPrice(Math.max(...prices))}. Tell me a name, like “shimmer abaya” or “check”, and I'll show you.`,
      links: [{ label: "Shop all", href: "/shop" }],
    };
  }
  if (greetWords.test(text)) {
    return {
      text: "Hello! How can I help you today? Pick a topic below or type your question.",
    };
  }
  if (thanksWords.test(text)) {
    return { text: "You're welcome! Anything else I can help with?" };
  }
  return {
    text: "Sorry, I didn't quite get that. Try a topic below, or chat with our team on Messenger.",
    links: [{ label: "Open Messenger", href: messengerHref, external: true }],
  };
}
