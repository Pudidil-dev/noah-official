export type NewsCategory = "Pengumuman" | "Musik" | "Konser" | "Personal" | "Kolaborasi";

export type News = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  category: NewsCategory;
  cover: string;
  featured?: boolean;
  readTime?: string;
  author?: string;
  body?: string[];
};

export const news: News[] = [
  {
    id: "noah-hiatus-2024",
    slug: "noah-umumkan-hiatus-apa-yang-terjadi-selanjutnya",
    title: "NOAH Umumkan Hiatus: Apa yang Terjadi Selanjutnya?",
    excerpt:
      "Setelah dekade penuh kesuksesan, Ariel dan kawan-kawan memutuskan untuk mengambil jeda panjang untuk eksplorasi kreatif baru.",
    date: "2024-01-15",
    category: "Pengumuman",
    cover:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1600&q=80&auto=format&fit=crop",
    featured: true,
    readTime: "6 menit",
    author: "Redaksi NOAH",
    body: [
      "Setelah dua dekade berdiri di garda depan industri musik Indonesia, NOAH secara resmi mengumumkan masa hiatus yang dimulai sejak awal 2024. Pengumuman ini disampaikan langsung oleh Ariel melalui konferensi pers terbatas di Bandung — kota yang memulai segalanya.",
      "Hiatus bukanlah perpisahan. Bagi Ariel, Lukman, dan David, ini adalah ruang yang diperlukan untuk merawat kreativitas. \"Kami ingin kembali dengan sesuatu yang benar-benar bermakna,\" tutur Ariel. \"Industri ini sering memaksa kita berlari tanpa henti, dan kami percaya istirahat adalah bagian dari proses berkarya.\"",
      "Selama masa hiatus, masing-masing personil akan menjalani proyek pribadi. Ariel dikabarkan mendalami penulisan lirik dengan format buku, sementara Lukman akan fokus pada produksi musisi muda di studio rumahnya. David, di sisi lain, sedang menyiapkan kolaborasi orkestra yang akan diumumkan secara terpisah.",
      "Untuk Sahabat NOAH, manajemen menjanjikan komunikasi yang konsisten. Newsletter eksklusif, livestream sesekali, dan rilisan arsip dari era tur dunia akan tetap menjadi bagian dari kehidupan komunitas selama band tidak aktif tampil di panggung besar.",
      "Pesan terakhir dari band: \"Terima kasih sudah menemani perjalanan dua dekade ini. Sampai bertemu lagi — dalam musik yang lebih dewasa, lebih jujur, dan lebih NOAH dari sebelumnya.\"",
    ],
  },
  {
    id: "kolaborasi-orkestra",
    slug: "kolaborasi-spesial-noah-dengan-orkestra-nasional",
    title: "Kolaborasi Spesial NOAH dengan Orkestra Nasional",
    excerpt:
      "Sebuah mahakarya baru yang menggabungkan elemen rock alternatif dengan kemegahan simfoni klasik.",
    date: "2024-01-12",
    category: "Musik",
    cover:
      "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1200&q=80&auto=format&fit=crop",
    readTime: "4 menit",
    author: "Tim Editorial",
    body: [
      "Tepat di awal tahun, NOAH merilis kolaborasi yang akan dikenang panjang oleh para pendengar setianya. Bersama Orkestra Nasional Indonesia, mereka menerjemahkan ulang sembilan lagu signature ke dalam format orkestra penuh.",
      "Proyek ini dikerjakan selama tujuh bulan di studio yang khusus disiapkan untuk merekam string section secara live. Konduktor Maestro Addie MS turut terlibat dalam aransemen, memberikan sentuhan klasik yang tidak menghilangkan karakter aslinya.",
      "Lagu-lagu yang dipilih mewakili tiga era penting band: Bintang di Surga, Seperti Seharusnya, dan Keterkaitan Keterikatan. Setiap track diberi durasi lebih panjang, dengan ruang eksplorasi instrumental yang sebelumnya tidak pernah dieksekusi di rilisan studio.",
      "\"Kami ingin pendengar lama mendengar versi yang lebih besar dari ingatan mereka,\" jelas Lukman. \"Sementara pendengar baru bisa masuk ke karya kami melalui pintu yang lebih elegan.\"",
    ],
  },
  {
    id: "tiket-final-show",
    slug: "tiket-konser-the-final-show-terjual-habis",
    title: "Tiket Konser 'The Final Show' Terjual Habis dalam 5 Menit",
    excerpt:
      "Antusiasme fans memuncak menyambut pertunjukan terakhir sebelum masa hiatus resmi dimulai.",
    date: "2024-01-08",
    category: "Konser",
    cover:
      "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=1200&q=80&auto=format&fit=crop",
    readTime: "3 menit",
    author: "Tim Tur",
    body: [
      "Dalam waktu lima menit, seluruh tiket konser \"The Final Show\" — pertunjukan penutup NOAH sebelum hiatus — habis terjual di seluruh kategori. Server resmi sempat mengalami antrian hingga 70 ribu pengunjung simultan pada menit pertama window pre-sale Sahabat NOAH.",
      "Konser akan diadakan di stadion outdoor berkapasitas 80 ribu penonton, dengan tata panggung tiga sisi dan setlist yang mencakup empat dekade karya — termasuk dua lagu yang belum pernah dibawakan di panggung resmi sebelumnya.",
      "Manajemen menegaskan tidak akan ada pre-sale tambahan ataupun pembukaan tribun cadangan. \"Kami ingin acara ini intim secara emosional,\" tutur Tim Tur. \"Lebih kecil dari potensi pasar, tetapi lebih dekat dari biasanya.\"",
      "Bagi Sahabat NOAH yang belum mendapatkan tiket, livestream resmi akan disiarkan secara global dengan akses gratis selama 48 jam pasca konser.",
    ],
  },
  {
    id: "ariel-cerita-dibalik-lirik",
    slug: "ariel-berbagi-cerita-dibalik-lirik-lagu-teranyar",
    title: "Ariel Berbagi Cerita Dibalik Lirik Lagu Teranyar",
    excerpt:
      "Wawancara eksklusif mengenai proses kreatif dan refleksi perjalanan karir musiknya selama dua dekade.",
    date: "2024-01-05",
    category: "Personal",
    cover:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=80&auto=format&fit=crop",
    readTime: "8 menit",
    author: "Wawancara: Redaksi",
    body: [
      "Di sebuah kafe kecil di Bandung — tempat dua puluh tahun lalu band ini berlatih secara rutin — Ariel duduk dengan kopi hitam dan notebook yang sudah memutih halamannya. Wawancara ini terjadi tanpa rencana matang, dan justru menghasilkan refleksi paling personal yang pernah ia bagikan.",
      "\"Lirik bukan tentang siapa yang bicara,\" katanya membuka percakapan. \"Lirik adalah tentang siapa yang sedang mendengarkan, dan apa yang mereka butuhkan dari kalimat itu.\"",
      "Ia bercerita panjang tentang lagu-lagu yang lahir dari momen kehilangan, dan bagaimana lagu-lagu lain justru lahir dari kebahagiaan kecil yang sering luput dari catatan. Ada kalimat-kalimat yang ia tulis di pinggir jalan, ada yang ia rekam di voice memo selama tur, dan ada yang menetap selama bertahun-tahun di buku catatan sebelum akhirnya menemukan rumahnya di sebuah lagu.",
      "\"Saya semakin tua, semakin sadar bahwa lirik yang baik tidak perlu pintar. Ia hanya perlu jujur. Dan kejujuran itu hampir selalu sederhana.\"",
      "Wawancara berlangsung lebih dari dua jam. Banyak bagian yang akan kami bagikan secara bertahap di kanal Sahabat NOAH — termasuk versi audio terlengkap yang akan menjadi episode pertama dari podcast resmi band.",
    ],
  },
  {
    id: "studio-makin-rapat",
    slug: "studio-makin-rapat-sesi-rekaman-eksklusif",
    title: "Studio Makin Rapat: Sesi Rekaman Eksklusif",
    excerpt:
      "Dokumentasi sehari di studio rekaman, dari sound check hingga jam improvisasi bersama produser.",
    date: "2023-12-22",
    category: "Musik",
    cover:
      "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=1200&q=80&auto=format&fit=crop",
    readTime: "5 menit",
    author: "Tim Studio",
    body: [
      "Tim editorial diberi akses penuh selama 12 jam ke studio rekaman utama band. Dari mikrofon vocal yang sengaja dirakit ulang, sampai patch board yang masih analog — semuanya bercerita tentang dedikasi pada karakter sonik yang khas.",
      "Hari itu, band sedang menggarap satu track yang belum berjudul. Lukman mengeksplorasi dua pedal baru, sementara David memainkan piano elektrik yang baru saja datang dari Jepang. Ariel datang siang, mendengarkan tiga kali, lalu meminta semua orang keluar selama dua puluh menit untuk menulis ulang melodinya sendirian.",
      "Hasilnya: satu chord progression yang sederhana, tapi dengan ruang nafas yang lebih lebar. Dan sebuah refrain yang, menurut David, \"terdengar seperti rumah.\"",
      "Track ini direncanakan untuk dirilis sebagai single comeback ketika hiatus resmi berakhir. Tidak ada tanggal yang dijanjikan — namun fragmen kecilnya bisa kamu dengar di episode podcast Sahabat NOAH yang akan tayang bulan depan.",
    ],
  },
  {
    id: "kolaborasi-fashion",
    slug: "noah-x-local-streetwear-collab",
    title: "NOAH × Streetwear Lokal: Kolaborasi Fashion Eksklusif",
    excerpt:
      "Capsule collection limited edition dengan label streetwear lokal — campuran rock identity dan culture jalanan.",
    date: "2023-12-10",
    category: "Kolaborasi",
    cover:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=1200&q=80&auto=format&fit=crop",
    readTime: "4 menit",
    author: "Tim Merch",
    body: [
      "NOAH meluncurkan capsule collection terbatas bersama label streetwear lokal yang dikenal lewat estetika monokrom dan grafik tipografi tegas. Koleksi ini terdiri dari delapan piece — dari kaos, hoodie, jaket overshirt, hingga topi snapback dengan bordir 3D yang jadi signature collab.",
      "Setiap piece menggunakan grafik arsip dari era Peterpan yang dirombak ulang. Tidak ada cetakan ulang setelah stok habis — sebuah keputusan yang sengaja diambil untuk menjaga eksklusivitas koleksi.",
      "Penjualan dilakukan exclusively melalui Toko resmi NOAH, dan Sahabat NOAH mendapat 24 jam early access sebelum publik umum. Sebagian dari hasil penjualan akan disalurkan ke yayasan musik komunitas yang dibina band sejak 2018.",
    ],
  },
];

export type MediaItem = {
  id: string;
  type: "video" | "photo";
  title: string;
  caption: string;
  thumb: string;
};

export const mediaItems: MediaItem[] = [
  {
    id: "video-recording-1",
    type: "video",
    title: "Proses Rekaman Studio",
    caption: "Melihat lebih dekat pembuatan album terakhir.",
    thumb:
      "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "photo-backstage",
    type: "photo",
    title: "Backstage Moments",
    caption: "Persiapan sebelum naik ke panggung megah.",
    thumb:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "video-wanitaku",
    type: "video",
    title: "The Making of 'Wanitaku'",
    caption: "Eksplorasi sound design yang mendalam.",
    thumb:
      "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=900&q=80&auto=format&fit=crop",
  },
];

export const galleryFilters = [
  { id: "all", label: "Semua" },
  { id: "peterpan", label: "Peterpan Era" },
  { id: "noah", label: "NOAH Era" },
  { id: "konser", label: "Konser" },
  { id: "studio", label: "Studio" },
] as const;

export const pressKitItems = [
  {
    id: "bio",
    title: "Biografi Resmi",
    type: "PDF",
    size: "2.4 MB",
    icon: "FileText",
  },
  {
    id: "photos",
    title: "Foto Hi-Res Pack",
    type: "ZIP",
    size: "145.0 MB",
    icon: "Images",
  },
  {
    id: "logo",
    title: "Logo Pack",
    type: "SVG/PNG",
    size: "12.0 MB",
    icon: "BadgeCheck",
  },
] as const;

export const galleryImages = [
  "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=1200&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1200&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=1200&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&q=80&auto=format&fit=crop&sat=-100",
  "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200&q=80&auto=format&fit=crop",
];
