import type { Metadata } from "next";
import type { PageDefinition } from "@/lib/pages";

export function getPageMetadata(page: PageDefinition): Metadata {
  return {
    title: page.title,
    description: page.description,
    openGraph: {
      title: page.title,
      description: page.description,
      images: [{ url: page.image, width: 1920, height: 1080 }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [page.image],
    },
  };
}
