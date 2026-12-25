import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageMetadata } from "@/lib/metadata";
import { getPage, pages } from "@/lib/pages";

type RouteContext = {
  params: Promise<{ slug: string[] }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return pages
    .filter((page) => page.slug !== "/")
    .map((page) => ({ slug: page.slug.split("/").filter(Boolean) }));
}

function findPage(slug: string[]) {
  return getPage(`/${slug.join("/")}`);
}

export async function generateMetadata({
  params,
}: RouteContext): Promise<Metadata> {
  const page = findPage((await params).slug);
  if (!page) return {};
  return getPageMetadata(page);
}

export default async function Page({ params }: RouteContext) {
  const page = findPage((await params).slug);
  if (!page) notFound();
  const Content = page.component;
  return <Content />;
}
