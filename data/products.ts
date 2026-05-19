export type ProductCategory =
  | "kaos"
  | "hoodie"
  | "jaket"
  | "aksesoris"
  | "cd-vinyl"
  | "edisi-terbatas";

export type ProductBadge = "NEW" | "LIMITED" | "SOLD OUT";

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: ProductCategory;
  badge?: ProductBadge;
  remaining?: number;
  isLimitedEdition?: boolean;
  sizes?: string[];
};

export const productCategories: { id: ProductCategory | "all"; label: string; count: number }[] = [
  { id: "all", label: "Semua", count: 42 },
  { id: "kaos", label: "Kaos", count: 12 },
  { id: "hoodie", label: "Hoodie", count: 8 },
  { id: "jaket", label: "Jaket", count: 5 },
  { id: "aksesoris", label: "Aksesoris", count: 10 },
  { id: "cd-vinyl", label: "CD & Vinyl", count: 4 },
  { id: "edisi-terbatas", label: "Edisi Terbatas", count: 3 },
];

export const products: Product[] = [
  {
    id: "noah-logo-tee-black",
    slug: "noah-logo-tee-black",
    name: "NOAH Logo Tee Black",
    description: "Kaos katun premium dengan logo NOAH minimalis.",
    price: 250000,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=80&auto=format&fit=crop",
    category: "kaos",
    badge: "NEW",
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  {
    id: "noah-logo-tee-white",
    slug: "noah-logo-tee-white",
    name: "NOAH Logo Tee White",
    description: "Varian warna putih ikonik untuk tampilan bersih.",
    price: 250000,
    image:
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=900&q=80&auto=format&fit=crop",
    category: "kaos",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "bds-anniversary-hoodie",
    slug: "bintang-di-surga-anniversary-hoodie",
    name: "Bintang di Surga Anniversary Hoodie",
    description: "Edisi spesial perayaan album legendaris.",
    price: 550000,
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900&q=80&auto=format&fit=crop",
    category: "hoodie",
    badge: "LIMITED",
    remaining: 32,
    sizes: ["M", "L", "XL"],
  },
  {
    id: "noah-snapback-cap",
    slug: "noah-snapback-cap",
    name: "NOAH Snapback Cap",
    description: "Topi snapback kualitas premium dengan bordir 3D.",
    price: 185000,
    image:
      "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=900&q=80&auto=format&fit=crop",
    category: "aksesoris",
  },
  {
    id: "kk-vinyl",
    slug: "keterkaitan-keterikatan-vinyl",
    name: "Keterkaitan Keterikatan Vinyl",
    description: "Piringan hitam kualitas audiophile untuk kolektor.",
    price: 450000,
    image:
      "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?w=900&q=80&auto=format&fit=crop",
    category: "cd-vinyl",
  },
  {
    id: "noah-tote-bag",
    slug: "noah-tote-bag",
    name: "NOAH Tote Bag",
    description: "Tas kanvas tebal tahan lama untuk kegiatan sehari-hari.",
    price: 120000,
    image:
      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=900&q=80&auto=format&fit=crop",
    category: "aksesoris",
  },
  {
    id: "noah-tour-jacket",
    slug: "noah-tour-jacket",
    name: "NOAH Tour Jacket",
    description: "Jaket bomber dengan sulaman tour dates di lengan.",
    price: 850000,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=900&q=80&auto=format&fit=crop",
    category: "jaket",
    sizes: ["M", "L", "XL", "XXL"],
  },
  {
    id: "noah-cd-deluxe",
    slug: "seperti-seharusnya-cd-deluxe",
    name: "Seperti Seharusnya CD Deluxe",
    description: "CD edisi deluxe dengan booklet 24 halaman.",
    price: 195000,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=80&auto=format&fit=crop",
    category: "cd-vinyl",
  },
];

export const limitedEditions: Product[] = [
  {
    id: "limited-box-set",
    slug: "limited-edition-box-set",
    name: "Limited Edition Box Set",
    description:
      "Paket eksklusif berisi 3 vinyl, buku foto dokumentasi tur, dan sertifikat keaslian bertandatangan personil.",
    price: 1500000,
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&q=80&auto=format&fit=crop",
    category: "edisi-terbatas",
    badge: "LIMITED",
    remaining: 23,
    isLimitedEdition: true,
  },
  {
    id: "peterpan-legacy-tee",
    slug: "peterpan-legacy-tee",
    name: "Peterpan Legacy Tee",
    description:
      "Kaos edisi khusus mengenang perjalanan awal karir dengan desain grafis arsip original tahun 2003.",
    price: 350000,
    image:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=1200&q=80&auto=format&fit=crop",
    category: "edisi-terbatas",
    badge: "LIMITED",
    remaining: 12,
    isLimitedEdition: true,
    sizes: ["M", "L", "XL"],
  },
];

export const sortOptions = [
  { id: "newest", label: "Terbaru" },
  { id: "price-low", label: "Harga Terendah" },
  { id: "price-high", label: "Harga Tertinggi" },
  { id: "popular", label: "Populer" },
] as const;
