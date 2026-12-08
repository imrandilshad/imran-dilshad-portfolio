import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { profile } from "@/data/profile";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: `/${string}`;
}

// A page-level `openGraph` object replaces the inherited one, including the file-based image.
const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${profile.name} — ${profile.role}`,
};

/** Per-route metadata with its own canonical URL and social preview text. */
export function createPageMetadata({ title, description, path }: PageMetadataOptions): Metadata {
  const fullTitle = `${title} · ${siteConfig.shortTitle}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: siteConfig.shortTitle,
      title: fullTitle,
      description,
      locale: siteConfig.locale,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}
