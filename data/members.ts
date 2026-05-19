export type Member = {
  id: string;
  slug: string;
  name: string;
  fullName?: string;
  role: string;
  bio: string;
  longBio: string[];
  image: string;
  heroImage?: string;
  /** CSS object-position value applied to portrait images (card + hero). Defaults to "center top" for safer head-crop. */
  imagePosition?: string;
  era: "active" | "alumni";
  joined?: string;
  bornYear?: number;
  hometown?: string;
  signatureSongs: string[];
  gear?: { label: string; value: string }[];
  social?: { label: string; href: string }[];
};

export const members: Member[] = [
  {
    id: "ariel",
    slug: "ariel",
    name: "Ariel",
    fullName: "Nazril Irham",
    role: "Vokal / Frontman",
    bio: "Sang visioner dan penulis lirik utama yang suaranya telah menjadi soundtrack bagi jutaan orang.",
    longBio: [
      "Sebagai frontman NOAH, Ariel adalah suara dan wajah band sejak hari pertama. Lirik-liriknya yang emosional dan reflektif telah menjadi soundtrack pribadi bagi jutaan pendengar lintas generasi.",
      "Sebelum menjadi musisi, Ariel adalah seorang pelajar di Bandung yang mulai menulis puisi sejak SMA. Banyak lirik awal Peterpan lahir dari catatan-catatan pribadi yang awalnya tidak pernah dimaksudkan untuk dibagikan.",
      "Di luar panggung, ia adalah penulis aktif. Bukunya tentang proses kreatif terjual lebih dari 100.000 eksemplar dan menjadi referensi bagi banyak musisi muda. Saat hiatus, ia mendalami penulisan format buku yang lebih panjang.",
    ],
    image: "/images/members/ariel.jpg",
    heroImage: "/images/members/hero/ariel-hero.jpg",
    imagePosition: "center 25%",
    era: "active",
    joined: "2000",
    bornYear: 1981,
    hometown: "Pangkalpinang, Bangka",
    signatureSongs: ["Separuh Aku", "Mungkin Nanti", "Yang Terdalam", "Wanitaku"],
    gear: [
      { label: "Mikrofon", value: "Shure SM7B" },
      { label: "Monitor", value: "Sennheiser IE 500 Pro" },
      { label: "Notebook", value: "Moleskine hardcover" },
    ],
    social: [
      { label: "Instagram", href: "https://instagram.com/arielnoah" },
      { label: "Twitter", href: "https://twitter.com/arielnoah" },
    ],
  },
  {
    id: "lukman",
    slug: "lukman",
    name: "Lukman",
    fullName: "Lukman Hakim",
    role: "Gitar",
    bio: "Arsitek melodi gitar yang memberikan nuansa atmosferik khas pada setiap lagu NOAH.",
    longBio: [
      "Bergabung dengan band pada 2008, Lukman membawa karakter sonik yang lebih atmospheric ke dalam musik NOAH. Pengaruh shoegaze dan post-rock terdengar jelas dalam permainan gitarnya yang banyak menggunakan delay, reverb, dan modulasi tekstural.",
      "Sebelum bergabung, Lukman adalah session player di banyak rilisan rock independen di Bandung. Reputasinya sebagai gitaris yang fokus pada nuansa, bukan kecepatan, menjadi alasan utama band memilihnya saat formasi mengalami pergeseran.",
      "Selama hiatus, ia membuka studio rumah yang khusus memproduksi musisi muda. Beberapa rilisan independen dari studionya telah masuk chart Spotify Indonesia.",
    ],
    image: "/images/members/lukman.jpg",
    heroImage: "/images/members/hero/lukman-hero.jpg",
    imagePosition: "center 30%",
    era: "active",
    joined: "2008",
    bornYear: 1980,
    hometown: "Bandung",
    signatureSongs: ["Hero", "Tak Lagi Sama", "Suara Pikiranku", "Kupeluk Hatimu"],
    gear: [
      { label: "Gitar utama", value: "Fender American Vintage II Telecaster" },
      { label: "Pedalboard", value: "Strymon Big Sky · Timeline · Mobius" },
      { label: "Amplifier", value: "Fender Deluxe Reverb '65 reissue" },
    ],
    social: [{ label: "Instagram", href: "https://instagram.com/lukmannoah" }],
  },
  {
    id: "david",
    slug: "david",
    name: "David",
    fullName: "David Kurnia Albert",
    role: "Keyboard",
    bio: "Master harmonisasi yang membawa sentuhan modern lewat permainan keyboard dan piano yang elegan.",
    longBio: [
      "David melengkapi formasi NOAH pada 2009 setelah dikenal sebagai keyboardist berbakat di scene jazz Bandung. Latar belakang konservatorium yang ia miliki memberikan dimensi harmonik yang lebih kaya pada aransemen band.",
      "Di studio, David sering dipercaya untuk mengarahkan elemen-elemen orkestra dan string section. Banyak intro piano signature NOAH lahir dari sketsa-sketsa improvisasinya selama proses rekaman.",
      "Saat band hiatus, ia tengah menggarap proyek kolaborasi orkestra penuh — sebuah album simfonik yang akan diumumkan secara terpisah.",
    ],
    image: "/images/members/david.jpg",
    heroImage: "/images/members/hero/david-hero.jpg",
    imagePosition: "center top",
    era: "active",
    joined: "2009",
    bornYear: 1985,
    hometown: "Jakarta",
    signatureSongs: ["Bintang di Surga", "Khayalan Tingkat Tinggi", "Hidup Untukmu, Mati Tanpamu"],
    gear: [
      { label: "Keyboard", value: "Nord Stage 4 · Yamaha Montage 8" },
      { label: "Piano studio", value: "Yamaha C7 Grand" },
      { label: "Synth analog", value: "Moog Sub 37 · Sequential Prophet 6" },
    ],
    social: [{ label: "Instagram", href: "https://instagram.com/davidnoah" }],
  },
  {
    id: "andika",
    slug: "andika",
    name: "Andika",
    fullName: "Andika Naliputra",
    role: "Keyboard / Vokal Latar",
    bio: "Personil era awal Peterpan yang turut membentuk identitas sonik band.",
    longBio: [
      "Andika adalah salah satu pilar di era awal Peterpan. Permainan keyboardnya memberikan karakter melodik yang khas pada lagu-lagu klasik seperti \"Mimpi Yang Sempurna\" dan \"Topeng\".",
      "Setelah meninggalkan band pada akhir 2000-an, ia tetap aktif dalam industri musik melalui proyek-proyek solo dan produksi musisi indie.",
    ],
    image:
      "https://images.unsplash.com/photo-1485579149621-3123dd979885?w=900&q=80&auto=format&fit=crop",
    era: "alumni",
    bornYear: 1980,
    hometown: "Bandung",
    signatureSongs: ["Mimpi Yang Sempurna", "Topeng", "Aku & Bintang"],
  },
  {
    id: "indra",
    slug: "indra",
    name: "Indra",
    fullName: "Indra Setiawan",
    role: "Bass",
    bio: "Tulang punggung ritmik di banyak rilisan klasik era Peterpan.",
    longBio: [
      "Indra adalah jangkar ritmik Peterpan di era keemasan. Permainan bass-nya yang lincah dan musikal memberi fondasi bagi banyak lagu hits seperti \"Khayalan Tingkat Tinggi\" dan \"Ada Apa Denganmu\".",
      "Setelah hengkang, ia mendalami karir sebagai komposer untuk berbagai proyek film dan iklan, sambil sesekali muncul sebagai bintang tamu pada acara-acara musik tertentu.",
    ],
    image:
      "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=900&q=80&auto=format&fit=crop",
    era: "alumni",
    bornYear: 1979,
    hometown: "Bandung",
    signatureSongs: ["Khayalan Tingkat Tinggi", "Ada Apa Denganmu", "Diatas Normal"],
  },
  {
    id: "reza",
    slug: "reza",
    name: "Reza",
    fullName: "Reza Pahlevi",
    role: "Drum",
    bio: "Drummer original dengan karakter pukulan yang melegenda di panggung.",
    longBio: [
      "Reza adalah drummer original Peterpan yang dikenal lewat pukulan dinamis dan kontrol ritmik yang prima. Performanya di tur \"6 Kota dalam 24 Jam\" tahun 2004 menjadi salah satu pencapaian endurans paling diingat fans.",
      "Setelah era Peterpan, ia tetap aktif sebagai session player dan pernah turut menjadi guest performer di konser \"The Great Journey of NOAH\" 2023 — sebuah momen reuni emosional bagi para Sahabat NOAH.",
    ],
    image:
      "https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?w=900&q=80&auto=format&fit=crop",
    era: "alumni",
    bornYear: 1977,
    hometown: "Bandung",
    signatureSongs: ["Bintang di Surga", "Mungkin Nanti", "Aku & Bintang"],
  },
  {
    id: "uki",
    slug: "uki",
    name: "Uki",
    fullName: "Mohammad Kautsar",
    role: "Gitar",
    bio: "Salah satu sahabat dekat band yang berkontribusi besar di era Peterpan.",
    longBio: [
      "Uki memberikan kontribusi gitar yang khas pada banyak rilisan Peterpan. Karakter permainannya yang melodis dan suportif menjadikannya pasangan duet gitar yang ideal di studio dan panggung.",
      "Setelah meninggalkan band, ia mengejar passion-nya di bidang yang lebih personal, namun tetap menjaga hubungan baik dengan personil aktif NOAH.",
    ],
    image:
      "https://images.unsplash.com/photo-1471478331149-c72f17e33c73?w=900&q=80&auto=format&fit=crop",
    era: "alumni",
    bornYear: 1981,
    hometown: "Bandung",
    signatureSongs: ["Yang Terdalam", "Tak Bisakah", "Menunggumu"],
  },
];

export type Milestone = {
  year: string;
  title: string;
  description: string;
  highlight?: boolean;
};

export const milestones: Milestone[] = [
  {
    year: "1997",
    title: "Terbentuknya Topi",
    description:
      "Cikal bakal NOAH yang dibentuk di Bandung, mengawali perjalanan dari kafe ke kafe dengan semangat rock alternatif.",
  },
  {
    year: "2000",
    title: "Lahirnya Peterpan",
    description:
      "Resmi menggunakan nama Peterpan dan mulai merekam demo yang nantinya akan mengubah industri musik Indonesia.",
  },
  {
    year: "2004",
    title: "Bintang di Surga",
    description:
      "Album fenomenal yang terjual lebih dari 3.2 juta keping, menjadi salah satu album terlaris sepanjang masa di Indonesia.",
    highlight: true,
  },
  {
    year: "2007",
    title: "Asia Song Festival",
    description:
      "Tampil di pentas musik Asia bersama bintang internasional, mengukuhkan reputasi regional band.",
  },
  {
    year: "2012",
    title: "Reinkarnasi: NOAH",
    description:
      "Kembali dengan nama NOAH dan merilis 'Seperti Seharusnya', membuktikan kekuatan mereka tetap tak tertandingi.",
    highlight: true,
  },
  {
    year: "2015",
    title: "World Tour",
    description:
      "Menjelajah Los Angeles, San Francisco, Washington DC, dan New York — band pop-rock Indonesia di panggung dunia.",
  },
  {
    year: "2024",
    title: "Hiatus & Refleksi",
    description:
      "Mengambil waktu sejenak untuk istirahat dari panggung besar, demi persiapan karya yang lebih monumental.",
    highlight: true,
  },
];

export const achievements = [
  { icon: "Trophy", value: "3x", label: "AMI Awards" },
  { icon: "Star", value: "2x", label: "MTV Asia" },
  { icon: "Globe", value: "2007", label: "Asia Song Festival" },
  { icon: "Medal", value: "2", label: "MURI Records" },
  { icon: "Disc", value: "9M+", label: "Albums Sold" },
  { icon: "Heart", value: "KCA", label: "Nickelodeon" },
] as const;

export const inspirations = ["Nirvana", "Pearl Jam", "Coldplay", "U2", "Radiohead"];
