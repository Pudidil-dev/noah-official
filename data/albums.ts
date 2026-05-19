export type Track = {
  id: string;
  title: string;
  duration: number; // seconds
};

export type Album = {
  id: string;
  slug: string;
  title: string;
  year: number;
  era: "peterpan" | "noah";
  type: "Studio" | "Soundtrack" | "Kompilasi";
  cover: string;
  trackCount: number;
  badge?: string;
  description: string;
  tracks: Track[];
  streaming: {
    spotify?: string;
    apple?: string;
    youtube?: string;
    deezer?: string;
  };
};

export const albums: Album[] = [
  {
    id: "keterkaitan",
    slug: "keterkaitan-keterikatan",
    title: "Keterkaitan Keterikatan",
    year: 2019,
    era: "noah",
    type: "Studio",
    cover: "/images/albums/keterkaitan-keterikatan.jpg",
    trackCount: 8,
    description:
      "Album studio NOAH yang mendalami lapisan emosi pasca era keemasan, dengan produksi yang lebih rapat dan introspektif.",
    tracks: [
      { id: "wanitaku", title: "Wanitaku", duration: 282 },
      { id: "kupeluk", title: "Kupeluk Hatimu", duration: 254 },
      { id: "mendekati", title: "Mendekati Lugu", duration: 241 },
      { id: "kala", title: "Kala Cinta Menggoda", duration: 268 },
      { id: "waktu", title: "Waktu Yang Tepat", duration: 233 },
      { id: "rumah", title: "Rumah Cinta", duration: 215 },
      { id: "biarlah", title: "Biarlah Sendiri", duration: 246 },
      { id: "selalu", title: "Selalu Bersama", duration: 251 },
    ],
    streaming: { spotify: "#", apple: "#", youtube: "#", deezer: "#" },
  },
  {
    id: "second-chance",
    slug: "second-chance",
    title: "Second Chance",
    year: 2014,
    era: "noah",
    type: "Studio",
    cover: "/images/albums/second-chance.jpg",
    trackCount: 12,
    description:
      "Album studio yang membawa nuansa rock arena yang lebih lebar, dengan eksplorasi sound elektronik yang halus.",
    tracks: [
      { id: "hero", title: "Hero", duration: 232 },
      { id: "seperti-kemarin", title: "Seperti Kemarin", duration: 264 },
      { id: "suara-pikiranku", title: "Suara Pikiranku", duration: 248 },
      { id: "tak-lagi-sama", title: "Tak Lagi Sama", duration: 219 },
      { id: "ini-cinta", title: "Ini Cinta", duration: 235 },
      { id: "demi-kita", title: "Demi Kita", duration: 251 },
      { id: "puisi-adinda", title: "Puisi Adinda", duration: 226 },
      { id: "menunggumu-x", title: "Menunggumu", duration: 273 },
      { id: "kau-disitu", title: "Kau Disitu", duration: 238 },
      { id: "kupu-malam", title: "Kupu-Kupu Malam", duration: 244 },
      { id: "jangan-hapus", title: "Jangan Hapus Kekasih", duration: 257 },
      { id: "akhir", title: "Akhir Kisah", duration: 281 },
    ],
    streaming: { spotify: "#", apple: "#", youtube: "#" },
  },
  {
    id: "seperti-seharusnya",
    slug: "seperti-seharusnya",
    title: "Seperti Seharusnya",
    year: 2012,
    era: "noah",
    type: "Studio",
    badge: "1M+ TERJUAL",
    cover: "/images/albums/seperti-seharusnya.jpg",
    trackCount: 10,
    description:
      "Album debut NOAH yang menandai re-inkarnasi artistik. Kombinasi melodi yang catchy dengan lirik yang menyentuh.",
    tracks: [
      { id: "separuh-aku", title: "Separuh Aku", duration: 244 },
      { id: "hidup-untukmu", title: "Hidup Untukmu, Mati Tanpamu", duration: 266 },
      { id: "jika-engkau", title: "Jika Engkau", duration: 231 },
      { id: "raja-negeriku", title: "Raja Negeriku", duration: 218 },
      { id: "sendiri-lagi", title: "Sendiri Lagi", duration: 235 },
      { id: "puisi-adinda-2", title: "Puisi Adinda", duration: 226 },
      { id: "tak-lagi-sama-2", title: "Tak Lagi Sama", duration: 222 },
      { id: "terbangun-sendiri", title: "Terbangun Sendiri", duration: 247 },
      { id: "ini-cinta-2", title: "Ini Cinta", duration: 240 },
      { id: "demi-kita-2", title: "Demi Kita", duration: 251 },
    ],
    streaming: { spotify: "#", apple: "#", youtube: "#", deezer: "#" },
  },
  {
    id: "sings-legends",
    slug: "sings-legends",
    title: "Sings Legends",
    year: 2016,
    era: "noah",
    type: "Kompilasi",
    cover: "/images/albums/sings-legends.jpg",
    trackCount: 9,
    description:
      "Sebuah penghormatan kepada karya legendaris musik Indonesia, ditafsirkan ulang dengan karakter NOAH.",
    tracks: [
      { id: "andaikan", title: "Andaikan Kau Datang", duration: 228 },
      { id: "sajadah", title: "Sajadah Panjang", duration: 254 },
      { id: "biarlah-2", title: "Biarlah Sendiri", duration: 246 },
      { id: "isabella", title: "Isabella", duration: 264 },
      { id: "merah-putih", title: "Merah Putih", duration: 215 },
      { id: "yogyakarta", title: "Yogyakarta", duration: 274 },
      { id: "panggung-sandiwara", title: "Panggung Sandiwara", duration: 285 },
      { id: "rumah-kita", title: "Rumah Kita", duration: 247 },
      { id: "cinta", title: "Cinta", duration: 239 },
    ],
    streaming: { spotify: "#", apple: "#", youtube: "#" },
  },
  {
    id: "bintang-di-surga",
    slug: "bintang-di-surga",
    title: "Bintang di Surga",
    year: 2004,
    era: "peterpan",
    type: "Studio",
    badge: "3.2 JUTA TERJUAL",
    cover:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&q=80&auto=format&fit=crop&hue=0",
    trackCount: 10,
    description:
      "Album mahakarya yang mendefinisikan era keemasan Peterpan dengan deretan hits abadi.",
    tracks: [
      { id: "mungkin-nanti", title: "Mungkin Nanti", duration: 286 },
      { id: "ada-apa", title: "Ada Apa Denganmu", duration: 228 },
      { id: "kukatakan", title: "Kukatakan Dengan Indah", duration: 244 },
      { id: "khayalan", title: "Khayalan Tingkat Tinggi", duration: 252 },
      { id: "mimpi-yang", title: "Mimpi Yang Sempurna", duration: 264 },
      { id: "topeng", title: "Topeng", duration: 222 },
      { id: "jauh-mimpi", title: "Jauh Mimpiku", duration: 256 },
      { id: "menunggu-pagi", title: "Menunggu Pagi", duration: 240 },
      { id: "yang-terdalam", title: "Yang Terdalam", duration: 271 },
      { id: "diatas-normal", title: "Di Atas Normal", duration: 235 },
    ],
    streaming: { spotify: "#", apple: "#", youtube: "#", deezer: "#" },
  },
  {
    id: "alexandria-ost",
    slug: "alexandria",
    title: "Alexandria",
    year: 2005,
    era: "peterpan",
    type: "Soundtrack",
    cover:
      "https://images.unsplash.com/photo-1486496572940-2bb2341fdbdf?w=900&q=80&auto=format&fit=crop",
    trackCount: 11,
    description:
      "Soundtrack film yang membawa Peterpan ke era sinematik baru — emosional, megah, dan filmis.",
    tracks: [
      { id: "tak-bisakah", title: "Tak Bisakah", duration: 262 },
      { id: "menghapus-jejakmu", title: "Menghapus Jejakmu", duration: 245 },
      { id: "membebaniku", title: "Membebaniku", duration: 233 },
      { id: "sahabat", title: "Sahabat", duration: 260 },
      { id: "diatas-normal-2", title: "Di Atas Normal", duration: 230 },
      { id: "tak-ada-yang-abadi", title: "Tak Ada Yang Abadi", duration: 273 },
      { id: "berdua-tak-lagi", title: "Berdua Tak Lagi", duration: 247 },
      { id: "ku-katakan-2", title: "Ku Katakan Dengan Indah", duration: 258 },
      { id: "tertinggal-waktu", title: "Tertinggal Waktu", duration: 239 },
      { id: "topeng-2", title: "Topeng (Live)", duration: 267 },
      { id: "kita-tertawa", title: "Kita Tertawa", duration: 226 },
    ],
    streaming: { spotify: "#", apple: "#", youtube: "#" },
  },
];

export type Single = {
  id: string;
  title: string;
  year: number;
  album: string;
  /** Optional SoundCloud track URL — enables real playback when present. */
  soundcloudUrl?: string;
  /** Approximate duration in seconds — used while SoundCloud Widget loads metadata. */
  duration?: number;
};

export const singles: Single[] = [
  {
    id: "separuh-aku",
    title: "Separuh Aku",
    year: 2012,
    album: "Seperti Seharusnya",
    soundcloudUrl: "",
    duration: 244,
  },
  {
    id: "tak-bisakah",
    title: "Tak Bisakah",
    year: 2005,
    album: "OST Alexandria",
    soundcloudUrl: "",
    duration: 262,
  },
  {
    id: "menunggumu",
    title: "Menunggumu",
    year: 2008,
    album: "Sebuah Nama, Sebuah Cerita",
    soundcloudUrl:
      "",
    duration: 273,
  },
  {
    id: "khayalan-tt",
    title: "Khayalan Tingkat Tinggi",
    year: 2004,
    album: "Bintang di Surga",
    soundcloudUrl: "",
    duration: 252,
  },
  {
    id: "wanitaku",
    title: "Wanitaku",
    year: 2019,
    album: "Keterkaitan Keterikatan",
    soundcloudUrl: "",
    duration: 282,
  },
  {
    id: "yang-terdalam",
    title: "Yang Terdalam",
    year: 2004,
    album: "Bintang di Surga",
    soundcloudUrl: "",
    duration: 271,
  },
];

export const albumFilters = {
  era: [
    { id: "all", label: "Semua" },
    { id: "peterpan", label: "Peterpan 2000-2008" },
    { id: "noah", label: "NOAH 2012-Now" },
  ],
  type: [
    { id: "all", label: "Semua" },
    { id: "Studio", label: "Studio" },
    { id: "Soundtrack", label: "Soundtrack" },
    { id: "Kompilasi", label: "Kompilasi" },
  ],
} as const;
