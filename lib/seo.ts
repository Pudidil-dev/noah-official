import type { Metadata } from "next";

export const SITE_CONFIG = {
  name: "NOAH Official",
  shortName: "NOAH",
  url: "https://noah-band.com",
  description:
    "Situs resmi NOAH — band pop-rock terbaik Indonesia. Diskografi, tur, berita, komunitas Sahabat NOAH, dan merchandise eksklusif.",
  keywords: [
    "NOAH",
    "NOAH band",
    "Peterpan",
    "Ariel NOAH",
    "musik Indonesia",
    "pop rock Indonesia",
    "Sahabat NOAH",
    "diskografi NOAH",
    "tur NOAH",
    "merchandise NOAH",
  ],
  ogImage: "/og/og-default.jpg",
  twitter: "@noah_id",
  locale: "id_ID",
} as const;

type SeoInput = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: "website" | "article" | "music.album";
  noIndex?: boolean;
};

export function buildMetadata(input: SeoInput = {}): Metadata {
  const title = input.title
    ? `${input.title} — ${SITE_CONFIG.shortName}`
    : `${SITE_CONFIG.name} — Pop-Rock Indonesia`;
  const description = input.description ?? SITE_CONFIG.description;
  const url = input.path ? `${SITE_CONFIG.url}${input.path}` : SITE_CONFIG.url;
  const image = input.image ?? SITE_CONFIG.ogImage;

  return {
    metadataBase: new URL(SITE_CONFIG.url),
    title,
    description,
    keywords: SITE_CONFIG.keywords as unknown as string[],
    alternates: { canonical: url },
    robots: input.noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: input.type ?? "website",
      locale: SITE_CONFIG.locale,
      url,
      siteName: SITE_CONFIG.name,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      creator: SITE_CONFIG.twitter,
    },
    icons: {
      icon: "/favicon.ico",
      apple: "/apple-touch-icon.png",
    },
  };
}
