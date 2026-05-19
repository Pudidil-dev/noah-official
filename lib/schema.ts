import { SITE_CONFIG } from "./seo";
import { albums } from "@/data/albums";
import { events } from "@/data/events";

/** JSON-LD: MusicGroup */
export function musicGroupSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    name: "NOAH",
    alternateName: ["Peterpan", "NOAH Band"],
    url: SITE_CONFIG.url,
    foundingDate: "2000",
    foundingLocation: {
      "@type": "Place",
      name: "Bandung, Indonesia",
    },
    genre: ["Pop Rock", "Alternative Rock"],
    member: [
      { "@type": "Person", name: "Ariel", roleName: "Vokal" },
      { "@type": "Person", name: "Lukman", roleName: "Gitar" },
      { "@type": "Person", name: "David", roleName: "Keyboard" },
    ],
    sameAs: [
      "https://open.spotify.com/artist/noah",
      "https://music.apple.com/id/artist/noah",
      "https://www.youtube.com/noahofficial",
      "https://www.instagram.com/noah_id",
    ],
    album: albums.slice(0, 4).map((a) => ({
      "@type": "MusicAlbum",
      name: a.title,
      datePublished: String(a.year),
      numTracks: a.trackCount,
    })),
  };
}

/** JSON-LD: WebSite (with SearchAction) */
export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    inLanguage: "id-ID",
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_CONFIG.url}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

/** JSON-LD: ItemList of Events (use on tour page) */
export function eventListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: events.map((e, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "MusicEvent",
        name: e.title,
        startDate: e.date,
        location: { "@type": "Place", name: e.venue, address: e.city },
        performer: { "@type": "MusicGroup", name: "NOAH" },
        eventStatus: "https://schema.org/EventScheduled",
      },
    })),
  };
}

/** JSON-LD: BreadcrumbList helper */
export function breadcrumbSchema(items: Array<{ name: string; href: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_CONFIG.url}${item.href}`,
    })),
  };
}
