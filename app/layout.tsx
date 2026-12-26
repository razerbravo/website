import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CartPreviewProvider } from "@/components/cart-preview";
import { CartProvider } from "@/components/cart-provider";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import SiteInteractions from "@/components/site-interactions";
import { jetBrainsMono, plusJakartaSans } from "@/lib/fonts";
import "./globals.css";

const title = "JG Scripts | QBCore, Qbox & ESX FiveM Scripts";
const description =
  "JG Scripts makes the most popular premium vehicle scripts for your FiveM server, compatible with QBCore, Qbox & ESX.";

export const metadata: Metadata = {
  metadataBase: new URL("https://jgscripts.com"),
  title,
  description,
  icons: { icon: "/assets/favicon.ico" },
  openGraph: {
    title,
    description,
    images: [{ url: "/assets/media/og-image.png", width: 1920, height: 1080 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/assets/media/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${plusJakartaSans.className} ${jetBrainsMono.variable}`}
      data-mantine-color-scheme="dark"
    >
      <body>
        <CartProvider>
          <CartPreviewProvider>
            <div className="flex flex-col min-h-screen">
              <SiteHeader />
              <div className="flex-[1_0_auto]">{children}</div>
              <SiteFooter />
            </div>
            <SiteInteractions />
          </CartPreviewProvider>
        </CartProvider>
      </body>
    </html>
  );
}
