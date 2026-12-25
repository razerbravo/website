import { getPageMetadata } from "@/lib/metadata";
import { getPage } from "@/lib/pages";

const homePage = getPage("/")!;

if (!homePage) {
  throw new Error("Missing home page definition");
}

export const metadata = getPageMetadata(homePage);

export default function HomePageRoute() {
  const Content = homePage.component;
  return <Content />;
}
