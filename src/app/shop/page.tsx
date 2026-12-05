import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/page-header";
import { ShopGrid, ShopGridFromUrl } from "@/components/shop-grid";
import { shopProducts } from "@/lib/shop";

export const metadata: Metadata = {
  title: "Shop all",
  description:
    "Shop the full Hoorayeen collection — shimmer abayas, printed kaftans and everyday checks, with custom sizing and free delivery across Bangladesh.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Shop all" }]}
        eyebrow={`${shopProducts.length} pieces`}
        title={
          <>
            All <em className="italic text-wine">products.</em>
          </>
        }
        intro="Every piece can be made to your measurements. Free delivery all over Bangladesh."
      />
      <section className="pb-12 md:pb-16">
        <div className="container-luxe">
          <Suspense fallback={<ShopGrid pageSize={100} />}>
            <ShopGridFromUrl />
          </Suspense>
        </div>
      </section>
    </>
  );
}
