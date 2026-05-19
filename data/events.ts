export type EventStatus = "upcoming" | "past" | "world-tour" | "historic";

export type SetlistSection = {
  title: string;
  songs: string[];
};

export type Event = {
  id: string;
  slug: string;
  title: string;
  date: string; // ISO yyyy-mm-dd
  city: string;
  venue: string;
  status: EventStatus;
  cover?: string;
  description?: string;
  setlist?: SetlistSection[];
  guest?: string;
  cities?: string[];
};

export const events: Event[] = [
  {
    id: "great-journey-2023",
    slug: "the-great-journey-jakarta-2023",
    title: "The Great Journey of NOAH",
    date: "2023-12-03",
    city: "Jakarta",
    venue: "Ancol Beach City International Stadium",
    status: "past",
    cover:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&q=80&auto=format&fit=crop",
    description:
      "Konser perjalanan musikal NOAH dengan tata panggung sinematik dan setlist 17 lagu signature.",
    guest: "Reza (Original Drummer)",
    setlist: [
      {
        title: "Main Set",
        songs: [
          "Topeng",
          "Ada Gajah Dibalik Batu (Intro)",
          "Separuh Aku",
          "Mungkin Nanti",
          "Menghapus Jejakmu",
          "Tak Bisakah",
          "Yang Terdalam",
          "Bintang di Surga",
          "Khayalan Tingkat Tinggi",
          "Wanitaku",
        ],
      },
      {
        title: "Encore",
        songs: ["Walau Habis Terang", "Mimpi Yang Sempurna"],
      },
    ],
  },
  {
    id: "world-tour-2015-la",
    slug: "world-tour-2015-los-angeles",
    title: "World Tour 2015 — Los Angeles",
    date: "2015-09-12",
    city: "Los Angeles",
    venue: "Microsoft Theater",
    status: "world-tour",
    description:
      "Pemberhentian pertama tur dunia. Diaspora Indonesia memenuhi venue ikonik Los Angeles.",
  },
  {
    id: "asia-song-festival-2007",
    slug: "asia-song-festival-2007-busan",
    title: "Asia Song Festival — Busan, Korea",
    date: "2007-09-22",
    city: "Busan",
    venue: "Busan Asiad Main Stadium",
    status: "world-tour",
    description: "Wakili Indonesia di pesta musik Asia bersama nama-nama besar regional.",
  },
];

export type ArchiveEvent = {
  id: string;
  slug: string;
  title: string;
  year: number;
  cities: string[];
  flag: "HISTORIC EVENT" | "WORLD TOUR" | "MILESTONE";
  cover: string;
  hero?: string;
  story?: string[];
  highlights?: string[];
  gallery?: string[];
  setlistHighlights?: string[];
};

export const archiveEvents: ArchiveEvent[] = [
  {
    id: "6-cities-24h-2004",
    slug: "6-kota-24-jam-2004",
    title: "6 Kota dalam 24 Jam",
    year: 2004,
    flag: "HISTORIC EVENT",
    cities: ["Medan", "Padang", "Pekanbaru", "Lampung", "Semarang", "Surabaya"],
    cover:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&q=80&auto=format&fit=crop",
    hero:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=2400&q=80&auto=format&fit=crop",
    story: [
      "Sebuah ide yang awalnya terdengar mustahil: tampil di enam kota berbeda dalam waktu 24 jam. Pada Mei 2004, di puncak demam album \"Bintang di Surga\", Peterpan mewujudkan ide tersebut dengan dukungan tim teknis yang berlomba dengan waktu.",
      "Pesawat carter, koreografi load-in yang presisi, dan stamina personil yang luar biasa menjadikan tur ini ikon endurans dalam sejarah musik Indonesia. Setiap kota mendapat set yang berbeda, dengan total enam venue dan ribuan fans yang memenuhi setiap titik.",
      "Tur ini juga tercatat di MURI dan menjadi inspirasi bagi banyak band Indonesia tentang kemungkinan-kemungkinan yang tidak terbatas pada panggung musik.",
    ],
    highlights: [
      "6 kota Indonesia · 24 jam non-stop",
      "Tercatat di MURI Records",
      "± 30.000 penonton kumulatif",
      "Setlist berbeda di setiap kota",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&q=80&auto=format&fit=crop",
    ],
    setlistHighlights: [
      "Mungkin Nanti",
      "Ada Apa Denganmu",
      "Khayalan Tingkat Tinggi",
      "Yang Terdalam",
      "Topeng",
    ],
  },
  {
    id: "5-countries-24h-2012",
    slug: "5-negara-24-jam-2012",
    title: "5 Negara dalam 24 Jam",
    year: 2012,
    flag: "MILESTONE",
    cities: ["Melbourne", "Hong Kong", "Kuala Lumpur", "Singapore", "Jakarta"],
    cover:
      "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=1200&q=80&auto=format&fit=crop",
    hero:
      "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=2400&q=80&auto=format&fit=crop",
    story: [
      "Pasca transisi dari Peterpan menjadi NOAH, band melakukan tur peluncuran album \"Seperti Seharusnya\" yang dipresentasikan dalam format yang belum pernah dilakukan sebelumnya: lima negara dalam 24 jam.",
      "Dimulai dari Melbourne pagi hari, band terbang ke Hong Kong untuk siang, Kuala Lumpur sore, Singapore malam, dan ditutup dengan show besar di Jakarta tengah malam. Setiap venue dipilih untuk menampung diaspora Indonesia di kota tersebut.",
      "Tur ini menjadi pernyataan: NOAH bukan hanya kelahiran kembali Peterpan, tapi juga ekspansi ambisi internasional yang serius.",
    ],
    highlights: [
      "5 negara dalam 24 jam (rekor MURI)",
      "Album launch \"Seperti Seharusnya\"",
      "Live di 5 venue ikonik regional",
      "Diaspora Indonesia jadi pilar tur",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=1200&q=80&auto=format&fit=crop",
    ],
    setlistHighlights: [
      "Separuh Aku",
      "Hidup Untukmu Mati Tanpamu",
      "Jika Engkau",
      "Raja Negeriku",
    ],
  },
  {
    id: "us-tour-2015",
    slug: "us-tour-2015",
    title: "US Tour 2015",
    year: 2015,
    flag: "WORLD TOUR",
    cities: ["Los Angeles", "San Francisco", "Washington DC", "New York"],
    cover:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200&q=80&auto=format&fit=crop",
    hero:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=2400&q=80&auto=format&fit=crop",
    story: [
      "Empat kota besar Amerika Serikat dalam dua minggu. NOAH menjadi salah satu band Indonesia pertama yang melakukan tur konser resmi di tanah Amerika dengan promosi penuh dan tata produksi internasional.",
      "Microsoft Theater di Los Angeles menjadi pemberhentian pertama, diikuti San Francisco, Washington DC, dan ditutup dengan show penuh di New York. Setiap venue terjual habis dengan didominasi diaspora Indonesia, namun juga menarik penonton internasional yang penasaran dengan suara pop-rock Asia Tenggara.",
      "Tur ini menjadi titik balik secara simbolik: musik Indonesia layak hadir di panggung dunia dalam format yang sepenuhnya profesional.",
    ],
    highlights: [
      "4 kota AS dalam 14 hari",
      "Microsoft Theater LA · Beacon Theatre NYC",
      "Sold-out di seluruh kota",
      "Liputan media Asia-Amerika",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&q=80&auto=format&fit=crop",
    ],
    setlistHighlights: [
      "Hero",
      "Seperti Kemarin",
      "Yang Terdalam",
      "Tak Bisakah",
      "Walau Habis Terang",
    ],
  },
];

export const hiatusInfo = {
  since: "2024",
  message:
    "NOAH sedang hiatus sejak 2024. Daftar untuk menjadi yang pertama tahu tentang comeback show.",
};

export const eventTypes = [
  { id: "festival", label: "Festival Musik" },
  { id: "corporate", label: "Corporate Event" },
  { id: "private", label: "Private Concert" },
  { id: "brand", label: "Brand Partnership" },
];

export const managementContact = {
  email: "management@noah-band.com",
  phone: "+62 811-2222-3333",
  riderUrl: "/press/noah-technical-rider.pdf",
};
