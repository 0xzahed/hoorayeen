import type { Metadata } from "next";
import { CheckoutForm } from "@/components/cart/checkout-form";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Cart", href: "/cart" },
          { label: "Checkout" },
        ]}
        title={
          <>
            <em className="italic text-wine">Checkout.</em>
          </>
        }
      />
      <section className="py-10 md:py-12">
        <div className="container-luxe">
          <CheckoutForm />
        </div>
      </section>
    </>
  );
}
