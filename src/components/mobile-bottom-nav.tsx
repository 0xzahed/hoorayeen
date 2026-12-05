"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, LayoutGrid, MessageCircle, Store, Zap } from "lucide-react";
import { useChat } from "./chat/chat-provider";

// Mobile-only quick links, each to its own page. The cart lives in the
// header, so it is not repeated here.
const links = [
  { href: "/", label: "Home", icon: House },
  { href: "/shop", label: "Shop", icon: Store },
  { href: "/categories", label: "Categories", icon: LayoutGrid },
  { href: "/sale", label: "Sale", icon: Zap },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const { chatOpen, toggleChat } = useChat();
  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href ||
        pathname.startsWith(`${href}/`) ||
        (href === "/shop" && pathname.startsWith("/product/"));

  return (
    <nav
      aria-label="Quick links"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-ink/10 bg-ivory/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
    >
      <div className="flex">
        {links.map(({ href, label, icon: Icon }) => {
          const active = !chatOpen && isActive(href);
          return (
            <Link
              key={label}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`relative flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[10px] font-medium uppercase tracking-[0.06em] transition-colors ${
                active ? "text-wine" : "text-ink/60 active:text-wine"
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-1/4 top-0 h-0.5 rounded-b bg-wine transition-opacity ${
                  active ? "opacity-100" : "opacity-0"
                }`}
              />
              <Icon
                className="size-5"
                strokeWidth={active ? 2 : 1.5}
                fill={active && label === "Sale" ? "currentColor" : "none"}
              />
              {label}
            </Link>
          );
        })}
        <button
          type="button"
          onClick={toggleChat}
          aria-expanded={chatOpen}
          aria-controls="shop-chat"
          className={`relative flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[10px] font-medium uppercase tracking-[0.06em] transition-colors ${
            chatOpen ? "text-wine" : "text-ink/60 active:text-wine"
          }`}
        >
          <span
            aria-hidden="true"
            className={`absolute inset-x-1/4 top-0 h-0.5 rounded-b bg-wine transition-opacity ${
              chatOpen ? "opacity-100" : "opacity-0"
            }`}
          />
          <MessageCircle className="size-5" strokeWidth={chatOpen ? 2 : 1.5} />
          Contact
        </button>
      </div>
    </nav>
  );
}
