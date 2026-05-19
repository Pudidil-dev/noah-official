export const communityStats = [
  { value: "50K+", label: "Anggota" },
  { value: "32", label: "Chapter" },
  { value: "100+", label: "Event/Tahun" },
];

export type Story = {
  id: string;
  name: string;
  city: string;
  quote: string;
  avatar: string;
};

export const stories: Story[] = [
  {
    id: "andhika",
    name: "Andhika Prasetya",
    city: "Jakarta",
    quote:
      "NOAH mengubah hidup saya. Lirik-liriknya selalu menemani saat saya berada di titik terendah.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80&auto=format&fit=crop",
  },
  {
    id: "siti",
    name: "Siti Rahma",
    city: "Bandung",
    quote: "Menemukan keluarga baru di komunitas ini. Sahabat NOAH Bandung sangat suportif dan kreatif.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80&auto=format&fit=crop",
  },
  {
    id: "reza-fan",
    name: "Reza Kurniawan",
    city: "Surabaya",
    quote:
      "Koleksi merchandise saya sudah mencapai 100 item. Semua berawal dari kecintaan pada melodi Ariel.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80&auto=format&fit=crop",
  },
  {
    id: "maya",
    name: "Maya Indah",
    city: "Yogyakarta",
    quote:
      "Konser NOAH di Jogja adalah momen yang tak akan pernah saya lupakan seumur hidup saya.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80&auto=format&fit=crop",
  },
  {
    id: "bambang",
    name: "Bambang S.",
    city: "Medan",
    quote: "Dari Peterpan sampai NOAH, dedikasi band ini pada musik Indonesia benar-benar luar biasa.",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80&auto=format&fit=crop",
  },
  {
    id: "fajar",
    name: "Fajar Ramadhan",
    city: "Makassar",
    quote: "Menjadi admin chapter Makassar mengajarkan saya banyak hal tentang loyalitas dan kerja keras.",
    avatar:
      "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=400&q=80&auto=format&fit=crop",
  },
];

export type FanArtwork = {
  id: string;
  type: "Fan Art" | "Cover Song";
  author: string;
  likes: number;
  thumb: string;
};

export const fanArtworks: FanArtwork[] = [
  {
    id: "fa-1",
    type: "Fan Art",
    author: "Dimas Aditya",
    likes: 2400,
    thumb:
      "https://images.unsplash.com/photo-1518894781321-630e638d0742?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "fa-2",
    type: "Cover Song",
    author: "Sarah Aliyah",
    likes: 1800,
    thumb:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "fa-3",
    type: "Fan Art",
    author: "Rian Wijaya",
    likes: 3100,
    thumb:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "fa-4",
    type: "Cover Song",
    author: "Eka Putra",
    likes: 950,
    thumb:
      "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "fa-5",
    type: "Fan Art",
    author: "Dewi Sartika",
    likes: 1200,
    thumb:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=80&auto=format&fit=crop",
  },
];

export type Chapter = {
  id: string;
  city: string;
  members: number;
  leader: string;
};

export const chapters: Chapter[] = [
  { id: "jkt", city: "Jakarta", members: 8420, leader: "Hendry Kusuma" },
  { id: "bdg", city: "Bandung", members: 6150, leader: "Asep Kurnia" },
  { id: "sby", city: "Surabaya", members: 4890, leader: "Budi Santoso" },
  { id: "yog", city: "Yogyakarta", members: 3720, leader: "Rarasati" },
  { id: "mdn", city: "Medan", members: 2900, leader: "Iwan Ginting" },
  { id: "mks", city: "Makassar", members: 2140, leader: "Zulkifli" },
];

export type CommunityEvent = {
  id: string;
  date: string;
  title: string;
  city: string;
  description: string;
};

export const communityEvents: CommunityEvent[] = [
  {
    id: "gathnas",
    date: "2024-10-24",
    title: "Gathnas 2024 Sahabat NOAH Nasional",
    city: "Jakarta",
    description:
      "Pertemuan akbar tahunan seluruh chapter di Jakarta. Sesi jamming, diskusi, dan kejutan spesial.",
  },
  {
    id: "bdg-workshop",
    date: "2024-11-12",
    title: "Bandung Workshop Musik & Kopi",
    city: "Bandung",
    description:
      "Bedah instrumen lagu-lagu NOAH bersama musisi lokal dan sharing session antar Sahabat.",
  },
  {
    id: "yog-acoustic",
    date: "2024-12-05",
    title: "Yogyakarta Acoustic Night",
    city: "Yogyakarta",
    description:
      "Malam akustik Sahabat NOAH bersama tamu spesial dari musisi indie lokal Yogyakarta.",
  },
];

export const submissionCategories = [
  { id: "story", label: "Cerita Fan" },
  { id: "fanart", label: "Fan Art" },
  { id: "cover", label: "Cover Song" },
];
