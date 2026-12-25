import type { Metadata } from "next";
import type { ReactNode } from "react";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: "JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
  description:
    "JG Scripts makes the most popular premium vehicle scripts for your FiveM server, compatible with QBCore, Qbox & ESX.",
  icons: { icon: "/assets/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className="ijX6CW_variable ijX6CW_className"
      data-mantine-color-scheme="dark"
    >
      <body>
        <div className="flex flex-col min-h-screen">
          <SiteHeader />
          <div className="flex-[1_0_auto]">{children}</div>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
