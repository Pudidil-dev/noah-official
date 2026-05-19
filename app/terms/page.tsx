import type { Metadata } from "next";
import { LegalLayout, type LegalSection } from "@/components/layout/LegalLayout";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description:
    "Syarat dan ketentuan penggunaan situs resmi NOAH Official, termasuk pemesanan merchandise dan komunitas Sahabat NOAH.",
  path: "/terms",
});

const sections: LegalSection[] = [
  {
    id: "penerimaan",
    title: "Penerimaan Syarat",
    paragraphs: [
      "Dengan mengakses atau menggunakan situs noah-band.com, Anda menyetujui untuk terikat oleh syarat dan ketentuan ini. Jika Anda tidak menyetujui salah satu poin, mohon hentikan penggunaan situs.",
      "Kami dapat memperbarui dokumen ini sewaktu-waktu. Versi terbaru selalu tersedia di halaman ini, dengan tanggal pembaruan terakhir tercantum di atas.",
    ],
  },
  {
    id: "konten",
    title: "Konten dan Hak Cipta",
    paragraphs: [
      "Seluruh konten di situs ini — termasuk tetapi tidak terbatas pada lirik, musik, foto, video, logo, dan desain — adalah hak milik NOAH Official dan/atau mitra resminya. Anda tidak diperbolehkan menggunakan, menyalin, atau mendistribusikan konten tersebut tanpa izin tertulis sebelumnya.",
      "Untuk permintaan media, kerjasama, atau lisensi, hubungi press@noah-band.com.",
    ],
  },
  {
    id: "akun",
    title: "Akun Pengguna",
    paragraphs: [
      "Beberapa fitur situs memerlukan pendaftaran akun. Anda bertanggung jawab atas keamanan kredensial akun Anda dan semua aktivitas yang terjadi di bawahnya. Beritahu kami segera jika Anda mendeteksi penggunaan tidak sah.",
    ],
  },
  {
    id: "pemesanan",
    title: "Pemesanan Merchandise",
    paragraphs: [
      "Semua pemesanan tunduk pada ketersediaan stok. Kami berhak menolak atau membatalkan pesanan dalam kondisi tertentu, termasuk:",
    ],
    bullets: [
      "Kesalahan harga atau deskripsi yang teridentifikasi setelah pesanan dibuat.",
      "Indikasi pemesanan tidak sah atau aktivitas penipuan.",
      "Stok habis sebelum pesanan diproses.",
      "Pelanggaran terhadap kebijakan kami yang berlaku.",
    ],
  },
  {
    id: "pengembalian",
    title: "Pengembalian dan Pengembalian Dana",
    paragraphs: [
      "Anda dapat mengajukan pengembalian dalam 30 hari sejak tanggal pengiriman, dengan syarat produk dalam kondisi asli, tag dan kemasan utuh, serta belum digunakan. Pengembalian dana akan diproses dalam 7 hari kerja setelah produk diterima dan diverifikasi.",
      "Edisi terbatas dan produk yang disesuaikan tidak dapat dikembalikan kecuali terdapat cacat produksi.",
    ],
  },
  {
    id: "kontribusi-komunitas",
    title: "Kontribusi Komunitas",
    paragraphs: [
      "Saat Anda mengirim cerita, fan art, atau cover song ke komunitas Sahabat NOAH, Anda memberikan kepada kami lisensi non-eksklusif, bebas royalti, dan tidak terbatas waktu untuk menampilkan, mendistribusikan, dan mempromosikan konten tersebut di seluruh kanal resmi NOAH.",
      "Kami berkomitmen untuk selalu mencantumkan nama pembuat asli pada setiap karya yang dipublikasikan.",
    ],
  },
  {
    id: "perilaku-terlarang",
    title: "Perilaku Terlarang",
    bullets: [
      "Mengunggah konten yang melanggar hukum, melecehkan, atau memfitnah.",
      "Menggunakan alat otomatis untuk mengakses situs di luar batas wajar.",
      "Menyalahgunakan fitur komunitas untuk spam, penipuan, atau aktivitas komersial tidak sah.",
      "Mencoba mengakses sistem kami tanpa otorisasi atau merusak fungsi situs.",
    ],
  },
  {
    id: "batasan-tanggung-jawab",
    title: "Batasan Tanggung Jawab",
    paragraphs: [
      "Situs disediakan apa adanya tanpa jaminan apa pun. Sejauh diizinkan oleh hukum, NOAH Official tidak bertanggung jawab atas kerugian tidak langsung atau insidental yang timbul dari penggunaan situs.",
    ],
  },
  {
    id: "hukum-yang-berlaku",
    title: "Hukum yang Berlaku",
    paragraphs: [
      "Syarat ini diatur dan ditafsirkan sesuai dengan hukum Republik Indonesia. Setiap sengketa akan diselesaikan terlebih dahulu melalui musyawarah; bila tidak tercapai kesepakatan, akan diselesaikan di pengadilan yang berwenang di Jakarta.",
    ],
  },
  {
    id: "kontak-legal",
    title: "Hubungi Kami",
    paragraphs: [
      "Untuk pertanyaan terkait syarat dan ketentuan, hubungi legal@noah-band.com. Kami akan merespons dalam 14 hari kerja.",
    ],
  },
];

export default function TermsPage() {
  const breadcrumb = breadcrumbSchema([
    { name: "Beranda", href: "/" },
    { name: "Terms of Service", href: "/terms" },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <LegalLayout
        eyebrow="Terms of Service"
        title="Syarat & Ketentuan Penggunaan."
        description="Dokumen ini mengatur hak dan kewajiban Anda saat menggunakan situs noah-band.com, melakukan pemesanan, atau berkontribusi di komunitas Sahabat NOAH."
        lastUpdated="01 Mei 2026"
        sections={sections}
      />
    </>
  );
}
