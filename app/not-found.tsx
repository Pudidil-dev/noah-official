import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-wide min-h-[80vh] flex items-center justify-center py-section">
      <div className="text-center space-y-6 max-w-xl mx-auto">
        <p className="label-eyebrow">404 — Halaman tidak ditemukan</p>
        <h1 className="font-display text-h1 sm:text-display leading-[0.96] tracking-tight">
          Lagunya hilang, panggungnya gelap.
        </h1>
        <p className="text-body-lg text-muted">
          Halaman yang kamu cari tidak ada atau sudah dipindahkan. Mari kembali ke beranda.
        </p>
        <div className="flex justify-center">
          <Button asChild>
            <Link href="/">Kembali ke Beranda</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
