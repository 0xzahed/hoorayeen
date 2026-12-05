import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ShopGrid } from "@/components/shop-grid";
import { countFor, discountOf, shopProducts } from "@/lib/shop";

export const metadata: Metadata = {
  title: "Sale",
  description:
    "Hoorayeen pieces on sale — reduced prices with free delivery all over Bangladesh and cash on delivery.",
  alternates: { canonical: "/sale" },
};

const maxOff = Math.max(...shopProducts.map(discountOf));

export default function SalePage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Sale" }]}
        eyebrow={`${countFor("On sale")} pieces · up to ${maxOff}% off`}
        title={
          <>
            On <em className="italic text-wine">sale.</em>
          </>
        }
        intro="Reduced prices on selected pieces, while stock lasts. Free delivery and cash on delivery as always."
      />
      <section className="pb-12 md:pb-16">
        <div className="container-luxe">
          <ShopGrid initialFilter="On sale" pageSize={100} />
        </div>
      </section>
    </>
  );
}
