# Asset Swap Guide — NOAH Official

> **Tujuan:** Panduan lengkap untuk mengganti **gambar placeholder** (saat ini dari Unsplash) dan **mengaktifkan audio musik offline** dengan file asli milik Anda.
>
> **Audiens:** Tim brand / web admin yang akan men-deploy versi resmi ke production.

---

## Daftar Isi

1. [Ringkasan Cepat](#ringkasan-cepat)
2. [Setup Folder `public/`](#setup-folder-public)
3. [Bagian 1 — Mengganti Gambar](#bagian-1--mengganti-gambar)
   - [Spesifikasi Aset Gambar](#spesifikasi-aset-gambar)
   - [Peta Gambar per Halaman](#peta-gambar-per-halaman)
   - [Peta Gambar per File Data](#peta-gambar-per-file-data)
   - [Cara Mengganti URL menjadi Lokal](#cara-mengganti-url-menjadi-lokal)
   - [Konfigurasi `next.config.mjs`](#konfigurasi-nextconfigmjs)
4. [Bagian 2 — Mengaktifkan Audio Offline](#bagian-2--mengaktifkan-audio-offline)
   - [Spesifikasi File Audio](#spesifikasi-file-audio)
   - [Struktur Folder Audio](#struktur-folder-audio)
   - [Daftar File Audio yang Diperlukan](#daftar-file-audio-yang-diperlukan)
   - [Modifikasi Kode untuk Audio Asli](#modifikasi-kode-untuk-audio-asli)
5. [Aset SEO & Branding Tambahan](#aset-seo--branding-tambahan)
6. [Checklist Akhir Sebelum Deploy](#checklist-akhir-sebelum-deploy)

---

## Ringkasan Cepat

| Kategori | Jumlah file | Lokasi target | Format |
|---|---|---|---|
| Gambar | **85 referensi** (≈30 unik) | `public/images/` | `.webp` (utama) atau `.jpg` |
| Audio | **60 track** + 6 cover | `public/audio/` | `.mp3` 192–320 kbps |
| Cover album | 6 file | `public/images/albums/` | `.webp` 1000×1000 |
| Press kit | 3 file | `public/press/` | PDF, ZIP |
| Logo & favicon | 4 file | `public/` | SVG, ICO, PNG |
| Open Graph fallback | 1 file | `public/og/` | `.jpg` 1200×630 |

---

## Setup Folder `public/`

Buat struktur berikut di root project (`noah-official/public/`):

```
public/
├── audio/
│   ├── albums/
│   │   ├── keterkaitan/             # 8 .mp3
│   │   ├── second-chance/           # 12 .mp3
│   │   ├── seperti-seharusnya/      # 10 .mp3
│   │   ├── sings-legends/           # 9 .mp3
│   │   ├── bintang-di-surga/        # 10 .mp3
│   │   └── alexandria-ost/          # 11 .mp3
│   └── singles/                     # 6 .mp3 (singles hits)
│
├── images/
│   ├── albums/                      # cover album (1:1, 1000×1000)
│   ├── members/                     # portrait personil (3:4, 900×1200)
│   ├── members/hero/                # portrait detail (3:4, 1800×2400)
│   ├── events/                      # foto event/tur (16:9, 1600×900)
│   ├── events/hero/                 # foto hero event detail (21:9, 2400×1080)
│   ├── events/gallery/              # galeri event (4:3, 1200×900)
│   ├── products/                    # foto produk (1:1, 1200×1200)
│   ├── products/limited/            # foto limited edition (4:5, 1200×1500)
│   ├── news/                        # cover berita (16:10, 1600×1000)
│   ├── community/
│   │   ├── stories/                 # avatar fan (1:1, 400×400)
│   │   └── artworks/                # fan art / cover song (4:5, 900×1125)
│   ├── gallery/                     # galeri umum (16:9, 1600×900)
│   ├── feed/                        # IG feed footer (1:1, 900×900)
│   ├── hero/                        # hero homepage (16:9, 2400×1350)
│   └── about/                       # foto editorial cerita band
│
├── press/
│   ├── noah-biografi.pdf
│   ├── noah-photos-hires.zip
│   ├── noah-logo-pack.zip
│   └── noah-technical-rider.pdf
│
├── og/
│   └── og-default.jpg               # 1200×630 fallback OG image
│
├── favicon.ico                      # 32×32, 16×16 multi-resolution
├── apple-touch-icon.png             # 180×180
├── icon.svg                         # SVG vector logo
└── logo.svg                         # SVG vector logo (dark/light variants)
```

---

## Bagian 1 — Mengganti Gambar

### Spesifikasi Aset Gambar

| Kategori | Aspect Ratio | Resolusi minimum | Format | Catatan |
|---|---|---|---|---|
| Hero homepage | 16:9 | 2400×1350 | WebP | Sinematik, low-light, ada detail di area kanan-bawah |
| Cover album | 1:1 | 1000×1000 | WebP | Logo album minimal cropping |
| Portrait personil (card) | 3:4 | 900×1200 | WebP | Cocok untuk tampilan grayscale → color hover |
| Portrait personil (hero detail) | 3:4 | 1800×2400 | WebP | Versi besar untuk halaman detail anggota |
| Foto event / tur | 16:9 | 1600×900 | WebP | Aksi panggung |
| Hero event detail | 21:9 | 2400×1080 | WebP | Cinematic crop |
| Galeri event | 4:3 | 1200×900 | WebP | Mix wide + tight shots |
| Produk (default) | 1:1 | 1200×1200 | WebP | Background netral, lighting datar |
| Produk (limited) | 4:5 | 1200×1500 | WebP | Lifestyle / editorial mood |
| Cover berita | 16:10 | 1600×1000 | WebP | Editorial-friendly cropping |
| Avatar fan | 1:1 | 400×400 | WebP | Close-up, format sosmed |
| Fan art / cover song | 4:5 | 900×1125 | WebP | Konten user-generated |
| IG feed footer | 1:1 | 900×900 | WebP | Square, high-impact |
| Foto editorial about | 4:5 / 16:12 | 1400×1750 | WebP | Hitam-putih cinematic |

> **Tips ekspor:**
> - Gunakan **WebP** dengan quality 78–82 untuk balance ukuran/kualitas
> - Backup-format `.jpg` quality 85 jika butuh kompatibilitas browser lama (next/image otomatis menyajikan AVIF/WebP/JPEG sesuai dukungan klien)
> - Jangan lebih dari 400 KB per gambar pasca-ekspor

---

### Peta Gambar per Halaman

#### Halaman Beranda (`/`)

| Lokasi visual | Komponen | Path lokal target | File saat ini |
|---|---|---|---|
| Hero fullscreen | `components/sections/Hero.tsx` L13 | `/images/hero/home-hero.webp` | `photo-1429962714451-bb934ecdc4ec` |
| About preview portrait | `components/sections/AboutPreview.tsx` L8 | `/images/about/about-preview.webp` | `photo-1493225457124-a3eb161ffa5f` |
| Community CTA collage (4 foto) | `components/sections/CommunityCTA.tsx` L8-L11 | `/images/community/collage-{1,2,3,4}.webp` | 4 URL Unsplash |
| Newsletter feed grid (4 foto) | `components/sections/NewsletterFeed.tsx` L8-L11 | `/images/feed/feed-{1,2,3,4}.webp` | 4 URL Unsplash |

#### Halaman Cerita Band (`/cerita-band` + 7 detail page)

| Lokasi | File data | Path target | Keterangan |
|---|---|---|---|
| Editorial intro portrait | `app/cerita-band/page.tsx` L57 | `/images/about/cerita-intro.webp` | Hitam-putih cinematic group photo |
| Member card (active, ×3) | `data/members.ts` field `image` | `/images/members/{ariel,lukman,david}.webp` | Ratio 3:4 |
| Member hero (active, ×3) | `data/members.ts` field `heroImage` | `/images/members/hero/{ariel,lukman,david}.webp` | Versi besar 1800×2400 |
| Member card (alumni, ×4) | `data/members.ts` field `image` | `/images/members/{andika,indra,reza,uki}.webp` | Ratio 3:4 |

#### Halaman Diskografi (`/diskografi` + 6 detail page)

| Lokasi | File data | Path target |
|---|---|---|
| Cover album (×6) | `data/albums.ts` field `cover` | `/images/albums/{slug}.webp` |

Daftar slug album: `keterkaitan-keterikatan`, `second-chance`, `seperti-seharusnya`, `sings-legends`, `bintang-di-surga`, `alexandria`.

#### Halaman Tur & Event (`/tur-event` + 3 detail page)

| Lokasi | File data | Path target |
|---|---|---|
| Cover archive (×3) | `data/events.ts` field `cover` | `/images/events/{slug}.webp` |
| Hero detail (×3) | `data/events.ts` field `hero` | `/images/events/hero/{slug}.webp` |
| Galeri (4 per event = 12) | `data/events.ts` field `gallery[]` | `/images/events/gallery/{slug}-{1..4}.webp` |
| Cover event "great-journey" | `data/events.ts` L33 | `/images/events/great-journey-2023.webp` |

Slug archive event: `6-kota-24-jam-2004`, `5-negara-24-jam-2012`, `us-tour-2015`.

#### Halaman Berita & Media (`/berita-media` + 6 artikel)

| Lokasi | File data | Path target |
|---|---|---|
| Cover artikel (×6) | `data/news.ts` field `cover` | `/images/news/{slug}.webp` |
| Behind the scenes thumbs (×3) | `data/news.ts` `mediaItems[].thumb` | `/images/news/bts-{1,2,3}.webp` |
| Galeri foto (×8) | `data/news.ts` `galleryImages[]` | `/images/gallery/photo-{1..8}.webp` |

#### Halaman Sahabat NOAH (`/sahabat-noah`)

| Lokasi | File data | Path target |
|---|---|---|
| Avatar cerita fan (×6) | `data/community.ts` `stories[].avatar` | `/images/community/stories/{id}.webp` |
| Fan artwork thumb (×5) | `data/community.ts` `fanArtworks[].thumb` | `/images/community/artworks/{id}.webp` |

ID stories: `andhika`, `siti`, `reza-fan`, `maya`, `bambang`, `fajar`.
ID artworks: `fa-1` … `fa-5`.

#### Halaman Toko (`/toko` + 10 detail page)

| Lokasi | File data | Path target |
|---|---|---|
| Hero campaign | `app/toko/page.tsx` L41 | `/images/products/campaign-hero.webp` |
| Foto produk (×8) | `data/products.ts` `products[].image` | `/images/products/{slug}.webp` |
| Foto limited edition (×2) | `data/products.ts` `limitedEditions[].image` | `/images/products/limited/{slug}.webp` |

Slug produk lihat `data/products.ts` (NOAH Logo Tee Black, dst.).

---

### Peta Gambar per File Data

Tabel ini menunjukkan **setiap file `.ts` di folder `data/`** dan field gambar yang perlu diganti. Yang Anda perlu lakukan: ganti string URL Unsplash menjadi path lokal yang sesuai.

#### `data/members.ts`

| Personil | Field `image` | Field `heroImage` |
|---|---|---|
| Ariel | `/images/members/ariel.webp` | `/images/members/hero/ariel.webp` |
| Lukman | `/images/members/lukman.webp` | `/images/members/hero/lukman.webp` |
| David | `/images/members/david.webp` | `/images/members/hero/david.webp` |
| Andika | `/images/members/andika.webp` | — (alumni tidak butuh hero) |
| Indra | `/images/members/indra.webp` | — |
| Reza | `/images/members/reza.webp` | — |
| Uki | `/images/members/uki.webp` | — |

#### `data/albums.ts`

| Slug album | Field `cover` |
|---|---|
| `keterkaitan-keterikatan` | `/images/albums/keterkaitan-keterikatan.webp` |
| `second-chance` | `/images/albums/second-chance.webp` |
| `seperti-seharusnya` | `/images/albums/seperti-seharusnya.webp` |
| `sings-legends` | `/images/albums/sings-legends.webp` |
| `bintang-di-surga` | `/images/albums/bintang-di-surga.webp` |
| `alexandria` | `/images/albums/alexandria.webp` |

#### `data/products.ts`

| Slug produk | Field `image` |
|---|---|
| `noah-logo-tee-black` | `/images/products/noah-logo-tee-black.webp` |
| `noah-logo-tee-white` | `/images/products/noah-logo-tee-white.webp` |
| `bintang-di-surga-anniversary-hoodie` | `/images/products/bintang-di-surga-anniversary-hoodie.webp` |
| `noah-snapback-cap` | `/images/products/noah-snapback-cap.webp` |
| `keterkaitan-keterikatan-vinyl` | `/images/products/keterkaitan-keterikatan-vinyl.webp` |
| `noah-tote-bag` | `/images/products/noah-tote-bag.webp` |
| `noah-tour-jacket` | `/images/products/noah-tour-jacket.webp` |
| `seperti-seharusnya-cd-deluxe` | `/images/products/seperti-seharusnya-cd-deluxe.webp` |
| `limited-edition-box-set` | `/images/products/limited/limited-edition-box-set.webp` |
| `peterpan-legacy-tee` | `/images/products/limited/peterpan-legacy-tee.webp` |

#### `data/news.ts`

| Slug artikel | Field `cover` |
|---|---|
| `noah-umumkan-hiatus-apa-yang-terjadi-selanjutnya` | `/images/news/noah-hiatus.webp` |
| `kolaborasi-spesial-noah-dengan-orkestra-nasional` | `/images/news/kolaborasi-orkestra.webp` |
| `tiket-konser-the-final-show-terjual-habis` | `/images/news/tiket-final-show.webp` |
| `ariel-berbagi-cerita-dibalik-lirik-lagu-teranyar` | `/images/news/ariel-cerita-lirik.webp` |
| `studio-makin-rapat-sesi-rekaman-eksklusif` | `/images/news/studio-rekaman.webp` |
| `noah-x-local-streetwear-collab` | `/images/news/streetwear-collab.webp` |

Plus: `mediaItems[]` (3 item BTS) dan `galleryImages[]` (8 foto galeri).

#### `data/events.ts`

| Slug event | Field `cover` | Field `hero` |
|---|---|---|
| `6-kota-24-jam-2004` | `/images/events/6-kota-24-jam-2004.webp` | `/images/events/hero/6-kota-24-jam-2004.webp` |
| `5-negara-24-jam-2012` | `/images/events/5-negara-24-jam-2012.webp` | `/images/events/hero/5-negara-24-jam-2012.webp` |
| `us-tour-2015` | `/images/events/us-tour-2015.webp` | `/images/events/hero/us-tour-2015.webp` |

Plus 12 foto galeri di field `gallery[]` (4 per event).

#### `data/community.ts`

| Cerita / Karya | Field `avatar` / `thumb` |
|---|---|
| Story Andhika | `/images/community/stories/andhika.webp` |
| Story Siti | `/images/community/stories/siti.webp` |
| Story Reza Kurniawan | `/images/community/stories/reza-fan.webp` |
| Story Maya | `/images/community/stories/maya.webp` |
| Story Bambang | `/images/community/stories/bambang.webp` |
| Story Fajar | `/images/community/stories/fajar.webp` |
| Fan Art `fa-1` (Dimas) | `/images/community/artworks/fa-1.webp` |
| Cover Song `fa-2` (Sarah) | `/images/community/artworks/fa-2.webp` |
| Fan Art `fa-3` (Rian) | `/images/community/artworks/fa-3.webp` |
| Cover Song `fa-4` (Eka) | `/images/community/artworks/fa-4.webp` |
| Fan Art `fa-5` (Dewi) | `/images/community/artworks/fa-5.webp` |

---

### Cara Mengganti URL menjadi Lokal

Untuk setiap field, ganti string URL menjadi path absolut yang dimulai dengan `/`. Next.js akan otomatis menyajikan dari folder `public/`.

**Sebelum:**
```ts
{
  id: "ariel",
  image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&q=80&auto=format&fit=crop",
  heroImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1800&q=80&auto=format&fit=crop",
}
```

**Sesudah:**
```ts
{
  id: "ariel",
  image: "/images/members/ariel.webp",
  heroImage: "/images/members/hero/ariel.webp",
}
```

Tidak perlu mengubah kode komponen — `next/image` mendukung `src` lokal maupun remote secara seragam.

---

### Konfigurasi `next.config.mjs`

Setelah semua URL Unsplash diganti dengan path lokal, hapus baris `remotePatterns` yang tidak perlu:

**Sebelum:**
```js
images: {
  remotePatterns: [
    { protocol: "https", hostname: "images.unsplash.com" },
    { protocol: "https", hostname: "lh3.googleusercontent.com" },
    { protocol: "https", hostname: "picsum.photos" },
  ],
},
```

**Sesudah** (jika tidak ada gambar remote sama sekali):
```js
images: {
  // Hanya tambahkan domain CDN milik Anda jika nantinya ada
  remotePatterns: [],
},
```

Atau jika tetap ingin mendukung CDN tertentu (misalnya Cloudinary atau S3 milik Anda):
```js
images: {
  remotePatterns: [
    { protocol: "https", hostname: "cdn.noah-band.com" },
    { protocol: "https", hostname: "noah-assets.s3.amazonaws.com" },
  ],
},
```

---

## Bagian 2 — Mengaktifkan Audio Offline

Saat ini sistem audio menggunakan **simulator progress** (RAF-based) tanpa file audio asli — ini disengaja agar UI bisa di-demo tanpa lisensi musik. Untuk aktivasi audio asli, ikuti langkah berikut.

### Spesifikasi File Audio

| Aspek | Nilai yang direkomendasikan |
|---|---|
| Format | **MP3** (universal) atau **AAC/M4A** |
| Bitrate | 192 kbps (good) — 320 kbps (audiophile) |
| Sample rate | 44.1 kHz |
| Channel | Stereo |
| Naming | Lowercase, slug-style (`separuh-aku.mp3`), tanpa spasi |
| Metadata ID3 | Title, Artist, Album, Year, Track Number |
| Ukuran ideal | 4–8 MB per track |

> **Catatan hak cipta:** Pastikan Anda memiliki lisensi distribusi atau menyajikan **preview 30-detik** saja. Untuk track lengkap, integrasikan dengan API streaming resmi (Spotify Web Playback SDK, Apple Music API).

---

### Struktur Folder Audio

```
public/audio/
├── albums/
│   ├── keterkaitan/
│   │   ├── wanitaku.mp3
│   │   ├── kupeluk.mp3
│   │   ├── mendekati.mp3
│   │   ├── kala.mp3
│   │   ├── waktu.mp3
│   │   ├── rumah.mp3
│   │   ├── biarlah.mp3
│   │   └── selalu.mp3
│   ├── second-chance/             # 12 file
│   ├── seperti-seharusnya/        # 10 file
│   ├── sings-legends/              # 9 file
│   ├── bintang-di-surga/           # 10 file
│   └── alexandria-ost/             # 11 file
└── singles/
    ├── separuh-aku.mp3
    ├── tak-bisakah.mp3
    ├── menunggumu.mp3
    ├── khayalan-tt.mp3
    ├── wanitaku.mp3
    └── yang-terdalam.mp3
```

---

### Daftar File Audio yang Diperlukan

Total: **60 track album** + **6 single**. Naming file harus **persis** sama dengan field `id` di `data/albums.ts` agar mapping otomatis bekerja.

#### Album: Keterkaitan Keterikatan (2019)

| Track ID | Judul | Durasi | File |
|---|---|---|---|
| `wanitaku` | Wanitaku | 4:42 | `wanitaku.mp3` |
| `kupeluk` | Kupeluk Hatimu | 4:14 | `kupeluk.mp3` |
| `mendekati` | Mendekati Lugu | 4:01 | `mendekati.mp3` |
| `kala` | Kala Cinta Menggoda | 4:28 | `kala.mp3` |
| `waktu` | Waktu Yang Tepat | 3:53 | `waktu.mp3` |
| `rumah` | Rumah Cinta | 3:35 | `rumah.mp3` |
| `biarlah` | Biarlah Sendiri | 4:06 | `biarlah.mp3` |
| `selalu` | Selalu Bersama | 4:11 | `selalu.mp3` |

#### Album: Second Chance (2014)

| Track ID | Judul | Durasi | File |
|---|---|---|---|
| `hero` | Hero | 3:52 | `hero.mp3` |
| `seperti-kemarin` | Seperti Kemarin | 4:24 | `seperti-kemarin.mp3` |
| `suara-pikiranku` | Suara Pikiranku | 4:08 | `suara-pikiranku.mp3` |
| `tak-lagi-sama` | Tak Lagi Sama | 3:39 | `tak-lagi-sama.mp3` |
| `ini-cinta` | Ini Cinta | 3:55 | `ini-cinta.mp3` |
| `demi-kita` | Demi Kita | 4:11 | `demi-kita.mp3` |
| `puisi-adinda` | Puisi Adinda | 3:46 | `puisi-adinda.mp3` |
| `menunggumu-x` | Menunggumu | 4:33 | `menunggumu-x.mp3` |
| `kau-disitu` | Kau Disitu | 3:58 | `kau-disitu.mp3` |
| `kupu-malam` | Kupu-Kupu Malam | 4:04 | `kupu-malam.mp3` |
| `jangan-hapus` | Jangan Hapus Kekasih | 4:17 | `jangan-hapus.mp3` |
| `akhir` | Akhir Kisah | 4:41 | `akhir.mp3` |

#### Album: Seperti Seharusnya (2012)

| Track ID | Judul | Durasi | File |
|---|---|---|---|
| `separuh-aku` | Separuh Aku | 4:04 | `separuh-aku.mp3` |
| `hidup-untukmu` | Hidup Untukmu, Mati Tanpamu | 4:26 | `hidup-untukmu.mp3` |
| `jika-engkau` | Jika Engkau | 3:51 | `jika-engkau.mp3` |
| `raja-negeriku` | Raja Negeriku | 3:38 | `raja-negeriku.mp3` |
| `sendiri-lagi` | Sendiri Lagi | 3:55 | `sendiri-lagi.mp3` |
| `puisi-adinda-2` | Puisi Adinda | 3:46 | `puisi-adinda-2.mp3` |
| `tak-lagi-sama-2` | Tak Lagi Sama | 3:42 | `tak-lagi-sama-2.mp3` |
| `terbangun-sendiri` | Terbangun Sendiri | 4:07 | `terbangun-sendiri.mp3` |
| `ini-cinta-2` | Ini Cinta | 4:00 | `ini-cinta-2.mp3` |
| `demi-kita-2` | Demi Kita | 4:11 | `demi-kita-2.mp3` |

#### Album: Sings Legends (2016) · Album: Bintang di Surga (2004) · Album: Alexandria (2005)

Lihat `data/albums.ts` untuk daftar lengkap track ID dan durasi. Pola sama: setiap entry track ID = nama file `.mp3`.

#### Singles Hits (untuk halaman `/diskografi` tabel singles)

| ID | Judul | File |
|---|---|---|
| `separuh-aku` | Separuh Aku | `separuh-aku.mp3` |
| `tak-bisakah` | Tak Bisakah | `tak-bisakah.mp3` |
| `menunggumu` | Menunggumu | `menunggumu.mp3` |
| `khayalan-tt` | Khayalan Tingkat Tinggi | `khayalan-tt.mp3` |
| `wanitaku` | Wanitaku | `wanitaku.mp3` |
| `yang-terdalam` | Yang Terdalam | `yang-terdalam.mp3` |

---

### Modifikasi Kode untuk Audio Asli

Setelah file `.mp3` tersedia di `public/audio/`, lakukan tiga modifikasi kode:

#### 1. Tambahkan field `src` di tipe Track

Edit `store/audio-store.ts`:

```ts
export type Track = {
  id: string;
  title: string;
  album: string;
  artist: string;
  duration: number;
  cover?: string;
  src?: string;          // ← TAMBAHKAN
};
```

#### 2. Tambahkan field `src` di setiap track di `data/albums.ts`

Edit `data/albums.ts`. Untuk setiap track tambahkan field `src`:

```ts
tracks: [
  {
    id: "wanitaku",
    title: "Wanitaku",
    duration: 282,
    src: "/audio/albums/keterkaitan/wanitaku.mp3",   // ← TAMBAHKAN
  },
  // ...
],
```

Dan saat memutar (di `AlbumCard`, `AlbumTracklist`, dll.), pastikan `src` dilewatkan ke `play()`. Lihat contoh di `app/diskografi/[slug]/AlbumTracklist.tsx`:

```ts
const queue = album.tracks.map((t) => ({
  id: t.id,
  title: t.title,
  album: album.title,
  artist: album.era === "peterpan" ? "Peterpan" : "NOAH",
  duration: t.duration,
  cover: album.cover,
  src: t.src,                                        // ← TAMBAHKAN
}));
```

(Lakukan hal yang sama di `components/cards/AlbumCard.tsx` dan `components/sections/Hero.tsx`.)

#### 3. Ganti simulator RAF dengan `<audio>` element asli

Replace seluruh isi `hooks/useAudioPlayer.ts` dengan implementasi berikut:

```ts
"use client";

import { useCallback, useEffect, useRef } from "react";
import { useAudioStore } from "@/store/audio-store";

/** Real audio player hook — wires the global Zustand state with an HTMLAudioElement. */
export function useAudioPlayer() {
  const isPlaying = useAudioStore((s) => s.isPlaying);
  const progress = useAudioStore((s) => s.progress);
  const currentTrack = useAudioStore((s) => s.currentTrack);
  const volume = useAudioStore((s) => s.volume);
  const setProgress = useAudioStore((s) => s.setProgress);
  const togglePlay = useAudioStore((s) => s.togglePlay);
  const next = useAudioStore((s) => s.next);
  const prev = useAudioStore((s) => s.prev);
  const play = useAudioStore((s) => s.play);
  const stop = useAudioStore((s) => s.stop);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialise <audio> element once on mount (client-only)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const el = new Audio();
    el.preload = "metadata";
    audioRef.current = el;

    const onTime = () => setProgress(el.currentTime);
    const onEnded = () => useAudioStore.getState().next();
    el.addEventListener("timeupdate", onTime);
    el.addEventListener("ended", onEnded);
    return () => {
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("ended", onEnded);
      el.pause();
      audioRef.current = null;
    };
  }, [setProgress]);

  // Sync src when track changes
  useEffect(() => {
    const el = audioRef.current;
    if (!el || !currentTrack?.src) return;
    if (el.src.endsWith(currentTrack.src)) return;
    el.src = currentTrack.src;
    el.load();
  }, [currentTrack?.src]);

  // Sync play/pause
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.play().catch((err) => {
        console.warn("Audio play() blocked:", err);
        useAudioStore.setState({ isPlaying: false });
      });
    } else {
      el.pause();
    }
  }, [isPlaying, currentTrack?.id]);

  // Sync volume
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const seek = useCallback(
    (value: number) => {
      const el = audioRef.current;
      if (el) el.currentTime = value;
      setProgress(value);
    },
    [setProgress]
  );

  return { isPlaying, progress, currentTrack, togglePlay, next, prev, play, stop, seek };
}
```

#### 4. (Opsional) Tambahkan fallback untuk track tanpa `src`

Jika ada track yang belum disediakan file MP3-nya, tambahkan guard di `AlbumTracklist`:

```ts
const handleTrackClick = (idx: number) => {
  const track = queue[idx];
  if (!track.src) {
    alert(`Audio untuk "${track.title}" belum tersedia.`);
    return;
  }
  // ... existing logic
};
```

#### 5. Test

```bash
npm run dev
# Buka http://localhost:3000/diskografi/seperti-seharusnya
# Klik track "Separuh Aku" — file MP3 akan diputar dari /audio/albums/seperti-seharusnya/separuh-aku.mp3
```

---

## Aset SEO & Branding Tambahan

### Favicon & Logo

Letakkan di root `public/`:

| File | Resolusi | Catatan |
|---|---|---|
| `favicon.ico` | 32×32 multi-res (16, 32, 48) | Favicon klasik untuk browser |
| `apple-touch-icon.png` | 180×180 | iOS home screen |
| `icon.svg` | Vector, 512×512 viewBox | Modern PWA icon (Next 15 auto-detect) |
| `logo.svg` | Vector | Logo NOAH untuk navbar/footer (opsional) |

Next.js 15 otomatis mendaftarkan `icon.svg` dan `apple-touch-icon.png` di `<head>` jika diletakkan di `app/`. Untuk kompatibilitas terluas, taruh kopinya di `public/`.

### Open Graph Image

| File | Resolusi | Catatan |
|---|---|---|
| `og/og-default.jpg` | 1200×630 | Fallback OG image saat sharing |

> Saat ini `app/opengraph-image.tsx` sudah men-generate OG image dinamis untuk halaman utama. Untuk per-page custom OG image, buat `app/{route}/opengraph-image.tsx` mengikuti pola yang sudah ada.

### Press Kit

Letakkan di `public/press/`:

| File | Tipe | Ukuran target |
|---|---|---|
| `noah-biografi.pdf` | PDF | ≤ 5 MB |
| `noah-photos-hires.zip` | ZIP berisi 8–12 JPG hi-res (3000×2000+) | ≤ 200 MB |
| `noah-logo-pack.zip` | ZIP berisi SVG, PNG, EPS | ≤ 20 MB |
| `noah-technical-rider.pdf` | PDF (audio, lighting, stage layout) | ≤ 10 MB |

URL download sudah di-wire di `data/news.ts` `pressKitItems` dan `data/events.ts` `managementContact.riderUrl`.

---

## Checklist Akhir Sebelum Deploy

### Gambar
- [ ] Semua 30 gambar unik sudah di-export ke `.webp` dengan resolusi sesuai tabel spesifikasi
- [ ] Folder structure `public/images/` sudah sesuai
- [ ] Semua URL `https://images.unsplash.com/...` di file `data/*.ts` sudah diganti ke path `/images/...`
- [ ] Hardcoded URL Unsplash di `components/sections/{Hero,AboutPreview,CommunityCTA,NewsletterFeed}.tsx` dan `app/{cerita-band,toko}/page.tsx` sudah diganti
- [ ] `next.config.mjs` `remotePatterns` sudah dibersihkan
- [ ] Test: jalankan `npm run build` — tidak ada error 404 image saat prerender

### Audio
- [ ] Semua 60+6 file MP3 sudah ditempatkan di `public/audio/` dengan naming konsisten
- [ ] `store/audio-store.ts` `Track` type sudah ditambahi field `src`
- [ ] Setiap track di `data/albums.ts` sudah dilengkapi field `src`
- [ ] `hooks/useAudioPlayer.ts` sudah diganti ke versi `HTMLAudioElement`
- [ ] `AlbumCard`, `AlbumTracklist`, dan caller `play()` lainnya sudah meneruskan field `src`
- [ ] Test: klik tombol play di album mana pun — audio benar-benar berbunyi

### SEO & Branding
- [ ] `public/favicon.ico`, `apple-touch-icon.png`, `icon.svg` sudah ada
- [ ] `public/og/og-default.jpg` (1200×630) sudah ada
- [ ] `public/press/` sudah berisi 4 file dokumen
- [ ] `lib/seo.ts` `SITE_CONFIG.url` sudah diganti ke domain produksi
- [ ] `data/navigation.ts` social links sudah diganti ke akun resmi NOAH

### Final Verification
- [ ] `npm run typecheck` — clean
- [ ] `npm run lint` — clean
- [ ] `npm run build` — semua route prerendered tanpa warning
- [ ] Test deployment ke Vercel preview / staging
- [ ] Lighthouse audit (Performance ≥ 90, Accessibility ≥ 95, SEO 100)

---

## FAQ Singkat

**Q: Bisakah saya pakai CDN seperti Cloudinary daripada lokal?**
A: Bisa. Tambahkan domain CDN ke `next.config.mjs` `remotePatterns`, lalu pakai URL CDN sebagai `image` field. Keuntungan CDN: auto-resize, transformasi, dan caching global.

**Q: Bagaimana kalau saya tidak punya 60 file MP3?**
A: Sistem akan tetap berfungsi dengan track yang tidak punya `src` — UI akan tetap menampilkan namanya, tapi klik play akan memunculkan warning. Anda bisa rilis bertahap.

**Q: Apakah perlu signed URL untuk audio?**
A: Untuk demo lokal tidak perlu. Untuk production dengan content protection, gunakan signed URL atau Spotify/Apple Music API SDK.

**Q: Format audio apa yang paling kompatibel?**
A: MP3 (universal). M4A/AAC sedikit lebih efisien tapi browser Firefox tertentu kadang bermasalah.

**Q: Apakah file `og/og-default.jpg` wajib?**
A: Tidak — `app/opengraph-image.tsx` sudah men-generate fallback dinamis. Tapi `og-default.jpg` sebagai fallback sangat dianjurkan untuk crawler yang tidak menjalankan edge runtime.

---

**Versi dokumen:** 1.0 · **Terakhir diperbarui:** 2026-05-17
