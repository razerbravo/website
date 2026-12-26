import type { Metadata } from "next";
import CartPage from "@/components/cart-page";

export const metadata: Metadata = {
  title: "Cart | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
  description:
    "JG Scripts makes the most popular premium vehicle scripts for your FiveM server, compatible with QBCore, Qbox & ESX.",
  openGraph: {
    title: "Cart | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "JG Scripts makes the most popular premium vehicle scripts for your FiveM server, compatible with QBCore, Qbox & ESX.",
    images: [{ url: "/assets/media/og-image.png", width: 1920, height: 1080 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cart | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "JG Scripts makes the most popular premium vehicle scripts for your FiveM server, compatible with QBCore, Qbox & ESX.",
    images: ["/assets/media/og-image.png"],
  },
};

export default function CartRoute() {
  return <CartPage />;
}
