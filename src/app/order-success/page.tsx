import type { Metadata } from "next";
import { OrderConfirmation } from "@/components/cart/order-confirmation";

export const metadata: Metadata = {
  title: "Order placed",
  robots: { index: false },
};

export default function OrderSuccessPage() {
  return (
    <section className="py-12 md:py-16">
      <div className="container-luxe max-w-3xl">
        <OrderConfirmation />
      </div>
    </section>
  );
}
