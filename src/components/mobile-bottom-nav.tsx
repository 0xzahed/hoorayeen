import Link from "next/link";
import { House, LayoutGrid, MessageCircle, Store, Zap } from "lucide-react";
import { shopHref } from "@/lib/shop";

// Mobile-only quick links. The cart lives in the header, so it is not
// repeated here.
const links = [
  { href: "/", label: "Home", icon: House },
  { href: "/shop", label: "Shop", icon: Store },
  { href: "/#categories", label: "Categories", icon: LayoutGrid },
  { href: shopHref("On sale"), label: "Sale", icon: Zap },
  { href: "/contact", label: "Contact", icon: MessageCircle },
];

export function MobileBottomNav() {
  return (
    <nav
      aria-label="Quick links"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-ink/10 bg-ivory/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
    >
      <div className="flex">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            className="flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[10px] font-medium uppercase tracking-[0.06em] text-ink/70 transition-colors active:text-wine"
          >
            <Icon
              className={`size-5 ${label === "Sale" ? "text-wine" : ""}`}
              strokeWidth={1.5}
            />
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
