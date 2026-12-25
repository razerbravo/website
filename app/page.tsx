import type { Metadata } from "next";
import { getPage } from "@/lib/pages";

const homePage = getPage("/")!;

if (!homePage) {
  throw new Error("Missing home page definition");
}

export const metadata: Metadata = {
  title: homePage.title,
  description: homePage.description,
};

export default function HomePageRoute() {
  const Content = homePage.component;
  return <Content />;
}
