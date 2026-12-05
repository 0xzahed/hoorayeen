import type { Metadata } from "next";
import { CartView } from "@/components/cart/cart-view";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Cart",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Cart" }]}
        title={
          <>
            Your <em className="italic text-wine">cart.</em>
          </>
        }
      />
      <section className="py-10 md:py-12">
        <div className="container-luxe">
          <CartView />
        </div>
      </section>
    </>
  );
}
