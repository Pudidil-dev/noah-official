export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export const PRIMARY_NAV: NavLink[] = [
  { label: "Cerita Band", href: "/cerita-band", description: "Perjalanan dari Topi, Peterpan, hingga NOAH." },
  { label: "Diskografi", href: "/diskografi", description: "Koleksi album, singles, dan video musik." },
  { label: "Tur & Event", href: "/tur-event", description: "Konser mendatang, arsip, dan booking." },
  { label: "Berita & Media", href: "/berita-media", description: "Berita terbaru, behind the scenes, press kit." },
  { label: "Sahabat NOAH", href: "/sahabat-noah", description: "Komunitas resmi penggemar NOAH." },
  { label: "Toko", href: "/toko", description: "Merchandise resmi & koleksi terbatas." },
];

export const FOOTER_NAV = {
  navigasi: [
    { label: "Tentang Band", href: "/cerita-band" },
    { label: "Tur Mendatang", href: "/tur-event" },
    { label: "Berita", href: "/berita-media" },
    { label: "Sahabat NOAH", href: "/sahabat-noah" },
  ],
  musik: [
    { label: "Spotify", href: "https://open.spotify.com" },
    { label: "Apple Music", href: "https://music.apple.com" },
    { label: "YouTube Music", href: "https://music.youtube.com" },
    { label: "Deezer", href: "https://deezer.com" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Press Kit", href: "/press-kit" },
    { label: "Contact", href: "/contact" },
  ],
};

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com/noah_id", icon: "instagram" },
  { label: "YouTube", href: "https://youtube.com/noahofficial", icon: "youtube" },
  { label: "Spotify", href: "https://open.spotify.com", icon: "spotify" },
  { label: "TikTok", href: "https://tiktok.com/@noah", icon: "tiktok" },
] as const;
