import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/seo";
import { albums } from "@/data/albums";
import { news } from "@/data/news";
import { products, limitedEditions } from "@/data/products";
import { members } from "@/data/members";
import { archiveEvents } from "@/data/events";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/cerita-band`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/diskografi`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/tur-event`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/berita-media`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/sahabat-noah`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/toko`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/search`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/press-kit`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const albumRoutes: MetadataRoute.Sitemap = albums.map((a) => ({
    url: `${base}/diskografi/${a.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.8,
  }));

  const newsRoutes: MetadataRoute.Sitemap = news.map((n) => ({
    url: `${base}/berita-media/${n.slug}`,
    lastModified: new Date(n.date),
    changeFrequency: "monthly",
    priority: n.featured ? 0.85 : 0.7,
  }));

  const productRoutes: MetadataRoute.Sitemap = [...products, ...limitedEditions].map((p) => ({
    url: `${base}/toko/${p.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: p.isLimitedEdition ? 0.9 : 0.75,
  }));

  const memberRoutes: MetadataRoute.Sitemap = members.map((m) => ({
    url: `${base}/cerita-band/${m.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  const eventRoutes: MetadataRoute.Sitemap = archiveEvents.map((e) => ({
    url: `${base}/tur-event/${e.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...albumRoutes,
    ...newsRoutes,
    ...productRoutes,
    ...memberRoutes,
    ...eventRoutes,
  ];
}
