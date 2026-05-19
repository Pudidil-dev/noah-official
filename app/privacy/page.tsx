import type { Metadata } from "next";
import { LegalLayout, type LegalSection } from "@/components/layout/LegalLayout";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "Kebijakan privasi resmi NOAH Official — bagaimana kami mengumpulkan, menggunakan, dan melindungi data Anda.",
  path: "/privacy",
});

const sections: LegalSection[] = [
  {
    id: "pengantar",
    title: "Pengantar",
    paragraphs: [
      "NOAH Official menghormati privasi Anda dan berkomitmen melindungi data pribadi yang Anda bagikan saat menggunakan situs ini. Kebijakan ini menjelaskan jenis informasi yang kami kumpulkan, bagaimana kami menggunakannya, dan hak-hak Anda terkait data tersebut.",
      "Dengan menggunakan situs noah-band.com Anda menyetujui praktik yang dijelaskan dalam dokumen ini. Jika Anda tidak menyetujui salah satu poin, mohon untuk tidak menggunakan layanan kami.",
    ],
  },
  {
    id: "data-yang-dikumpulkan",
    title: "Data yang Kami Kumpulkan",
    paragraphs: [
      "Kami hanya mengumpulkan data yang diperlukan untuk memberikan pengalaman terbaik. Berikut kategori utama:",
    ],
    bullets: [
      "Data identitas — nama, alamat email, dan nomor telepon yang Anda berikan saat mendaftar newsletter, mengirim inquiry, atau memesan merchandise.",
      "Data transaksi — riwayat pembelian, alamat pengiriman, dan detail pembayaran yang diproses oleh penyedia pembayaran tepercaya kami.",
      "Data teknis — alamat IP, jenis perangkat, browser, dan halaman yang dikunjungi melalui cookie dan analitik anonim.",
      "Konten yang Anda kirim — cerita, fan art, atau cover song yang Anda submit ke komunitas Sahabat NOAH.",
    ],
  },
  {
    id: "cara-penggunaan",
    title: "Bagaimana Kami Menggunakan Data",
    paragraphs: [
      "Data Anda digunakan secara terbatas dan proporsional dengan tujuan berikut:",
    ],
    bullets: [
      "Memproses pesanan, pengiriman, dan permintaan layanan pelanggan.",
      "Mengirim newsletter, pengumuman tur, dan penawaran khusus jika Anda berlangganan.",
      "Memoderasi dan memublikasikan kontribusi komunitas yang Anda kirim.",
      "Meningkatkan pengalaman situs melalui analitik agregat dan tidak teridentifikasi.",
      "Memenuhi kewajiban hukum dan menyelesaikan sengketa.",
    ],
  },
  {
    id: "berbagi-data",
    title: "Pembagian Data ke Pihak Ketiga",
    paragraphs: [
      "Kami tidak menjual data pribadi Anda. Kami hanya membagikan data ke mitra terbatas yang membantu menjalankan layanan, termasuk penyedia pembayaran, kurir pengiriman, platform email marketing, dan analitik. Setiap mitra terikat oleh perjanjian kerahasiaan dan standar perlindungan data yang setara.",
    ],
  },
  {
    id: "cookie",
    title: "Cookie dan Pelacakan",
    paragraphs: [
      "Situs ini menggunakan cookie esensial untuk fungsi keranjang dan preferensi bahasa, serta cookie analitik untuk memahami perilaku pengunjung secara agregat. Anda dapat menonaktifkan cookie melalui pengaturan browser, namun beberapa fitur mungkin tidak berfungsi sepenuhnya.",
    ],
  },
  {
    id: "hak-anda",
    title: "Hak Anda",
    paragraphs: [
      "Anda memiliki hak penuh atas data pribadi Anda, termasuk:",
    ],
    bullets: [
      "Hak akses — meminta salinan data yang kami simpan tentang Anda.",
      "Hak koreksi — memperbaiki data yang tidak akurat atau tidak lengkap.",
      "Hak penghapusan — meminta data Anda dihapus dari sistem kami.",
      "Hak berhenti berlangganan — keluar dari newsletter kapan saja.",
    ],
  },
  {
    id: "keamanan",
    title: "Keamanan Data",
    paragraphs: [
      "Kami menerapkan langkah teknis dan organisasi yang wajar untuk melindungi data Anda dari akses tidak sah, perubahan, atau pengungkapan. Data dikirim melalui koneksi terenkripsi (HTTPS) dan disimpan di server tepercaya dengan kontrol akses yang ketat.",
    ],
  },
  {
    id: "kontak",
    title: "Hubungi Kami",
    paragraphs: [
      "Untuk pertanyaan, permintaan akses, atau keluhan terkait data pribadi Anda, hubungi tim privasi kami di privacy@noah-band.com. Kami berkomitmen merespons dalam 14 hari kerja.",
    ],
  },
];

export default function PrivacyPage() {
  const breadcrumb = breadcrumbSchema([
    { name: "Beranda", href: "/" },
    { name: "Privacy Policy", href: "/privacy" },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <LegalLayout
        eyebrow="Privacy Policy"
        title="Kebijakan Privasi NOAH Official."
        description="Kami menghormati data Anda. Dokumen ini menjelaskan cara kami mengumpulkan, menggunakan, dan melindungi informasi pribadi yang Anda percayakan kepada kami."
        lastUpdated="01 Mei 2026"
        sections={sections}
      />
    </>
  );
}
