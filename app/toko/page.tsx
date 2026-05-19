import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Truck, Undo2 } from "lucide-react";
import { TokoClient } from "./TokoClient";
import { ProductCard } from "@/components/cards/ProductCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { limitedEditions } from "@/data/products";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Toko",
  description:
    "Merchandise resmi NOAH — kaos, hoodie, aksesoris, dan koleksi terbatas yang eksklusif untuk Sahabat NOAH.",
  path: "/toko",
});

const PERKS = [
  { icon: Truck, label: "Gratis Ongkir di atas Rp 500.000" },
  { icon: ShieldCheck, label: "Garansi Produk Resmi" },
  { icon: Undo2, label: "30 Hari Pengembalian" },
];

export default function TokoPage() {
  const breadcrumb = breadcrumbSchema([
    { name: "Beranda", href: "/" },
    { name: "Toko", href: "/toko" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      {/* Campaign Hero */}
      <section className="relative pt-28 lg:pt-32 pb-10 lg:pb-12 bg-ink-900 text-paper-100 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=2400&q=80&auto=format&fit=crop"
            alt="Koleksi merchandise NOAH"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-900 via-ink-900/80 to-ink-900/40" />
        </div>
        <div className="container-wide relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-label uppercase tracking-[0.32em] text-paper-100/65">Drop 2024</p>
            <h1 className="font-display text-h1 leading-[1.02] tracking-[-0.025em] text-balance">
              Koleksi Terbaru NOAH 2024.
            </h1>
            <p className="max-w-xl text-body lg:text-body-lg text-paper-100/75 text-pretty">
              Merchandise resmi eksklusif — beberapa item hanya tersedia dalam edisi
              terbatas. Belanja sekarang sebelum kehabisan.
            </p>
            <Button asChild>
              <Link href="#grid">
                Belanja Sekarang <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <ul className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
            {PERKS.map((p) => (
              <li
                key={p.label}
                className="flex items-center gap-3 px-4 py-2.5 rounded-md bg-paper-100/8 backdrop-blur-sm border border-paper-100/10 text-paper-100/85"
              >
                <p.icon className="h-4 w-4 text-brand" />
                <span className="text-body-sm">{p.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Shop grid (filters + products) — narrower top padding so user lands closer to product grid */}
      <section id="grid" className="container-wide pt-12 lg:pt-16 pb-section">
        <TokoClient />
      </section>

      {/* Limited editions */}
      <section className="bg-ink-900 text-paper-100 py-section border-y border-line-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-spotlight opacity-50" aria-hidden="true" />
        <div className="container-wide relative space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <SectionHeader
              eyebrow="Collector's Choice"
              title="Edisi Terbatas"
              description="Item eksklusif untuk kolektor sejati — bertanda tangan, bernomor, hanya tersedia sekali."
              className="[&_.editorial-rule]:bg-paper-100/70 [&_.label-eyebrow]:text-paper-100/70 [&_h2]:text-paper-100 [&_p]:text-paper-100/70"
            />
            <Button variant="outline" className="border-paper-100 text-paper-100 hover:bg-paper-100 hover:text-ink">
              Lihat Semua Koleksi <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {limitedEditions.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} variant="limited" />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container-wide py-section grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <p className="label-eyebrow flex items-center gap-3">
            <span className="editorial-rule" /> Newsletter Toko
          </p>
          <h2 className="font-display text-h2 sm:text-h1 leading-[1.05] tracking-tight text-balance">
            Dapatkan info rilisan terbatas lebih awal.
          </h2>
          <p className="max-w-prose text-body-lg text-muted text-pretty">
            Subscriber mendapat early access pre-sale 24 jam sebelum publik.
          </p>
        </div>
        <div className="lg:col-span-5">
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
