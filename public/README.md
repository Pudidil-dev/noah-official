# `public/` — Asset Drop Zone

Folder ini adalah tempat menaruh **semua aset statis** — gambar, audio, dokumen press, favicon, dan OG image.

> Untuk panduan lengkap (spesifikasi resolusi, naming, peta per-halaman, modifikasi kode untuk audio asli), lihat **[`../ASSETS.md`](../ASSETS.md)** di root project.

---

## Quick Reference

```
public/
├── audio/                    # File MP3 untuk pemutar musik
│   ├── albums/
│   │   ├── keterkaitan/             8 track
│   │   ├── second-chance/          12 track
│   │   ├── seperti-seharusnya/     10 track
│   │   ├── sings-legends/           9 track
│   │   ├── bintang-di-surga/       10 track
│   │   └── alexandria-ost/         11 track
│   └── singles/                     6 single
│
├── images/                   # Semua gambar website
│   ├── albums/                      cover album (1:1)
│   ├── members/                     portrait personil (3:4)
│   ├── members/hero/                portrait detail besar
│   ├── events/                      cover tur arsip
│   ├── events/hero/                 hero halaman event
│   ├── events/gallery/              foto galeri event
│   ├── products/                    foto produk (1:1)
│   ├── products/limited/            limited edition (4:5)
│   ├── news/                        cover artikel
│   ├── community/stories/           avatar fan
│   ├── community/artworks/          fan art / cover song
│   ├── gallery/                     galeri umum
│   ├── feed/                        IG feed homepage
│   ├── hero/                        hero homepage
│   └── about/                       editorial cerita band
│
├── press/                    # Dokumen press kit (PDF, ZIP)
└── og/                       # Open Graph fallback image (1200×630)
```

---

## Cara Kerja

1. Setiap path lokal yang dimulai dengan `/` akan diserve dari folder ini. Contoh: `/images/members/ariel.webp` → `public/images/members/ariel.webp`.
2. `next/image` otomatis mengoptimasi (resize, WebP/AVIF) gambar dari `public/`.
3. Audio diputar via `<audio>` element setelah modifikasi kode di [`hooks/useAudioPlayer.ts`](../hooks/useAudioPlayer.ts) — lihat [`ASSETS.md`](../ASSETS.md) Bagian 2.

---

## Format & Spesifikasi Cepat

| Tipe | Format | Resolusi minimum | Quality |
|---|---|---|---|
| Cover album | WebP | 1000×1000 | 80 |
| Portrait personil card | WebP | 900×1200 | 80 |
| Hero homepage | WebP | 2400×1350 | 75 |
| Foto produk | WebP | 1200×1200 | 82 |
| Audio track | MP3 | 192–320 kbps · 44.1 kHz stereo | — |

Detail lengkap → [`ASSETS.md`](../ASSETS.md).

---

## Naming Convention

- **Lowercase + slug-style**: `bintang-di-surga.webp`, `separuh-aku.mp3`
- **Tanpa spasi atau karakter khusus**
- **Sesuai field `slug` atau `id` di file `data/`** — supaya mapping otomatis bekerja

Contoh:

```ts
// data/albums.ts
{ slug: "bintang-di-surga", cover: "/images/albums/bintang-di-surga.webp" }
```

---

## Setelah Mengganti Aset

```bash
# 1. Verifikasi build
npm run build

# 2. Test lokal
npm run start

# 3. Audit Lighthouse di production preview
```

Kalau ada gambar 404 saat build, periksa kembali path di file `data/*.ts` — harus dimulai dengan `/` dan match dengan struktur folder ini.
