import type { Metadata } from "next";
import CartPage from "@/components/cart-page";

export const metadata: Metadata = {
  title: "Cart | JG Scripts",
  description: "Review your JG Scripts order and manage your cart.",
};

export default function CartRoute() {
  return <CartPage />;
}
