import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Download, FileText, Images, Mail, Music2 } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal, RevealItem } from "@/components/animation/Reveal";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { pressKitItems } from "@/data/news";
import { managementContact } from "@/data/events";

const ICON_MAP = { FileText, Images, BadgeCheck } as const;

export const metadata: Metadata = buildMetadata({
  title: "Press Kit",
  description:
    "Unduh materi resmi NOAH untuk media — biografi, foto hi-res, logo pack, dan kontak press resmi.",
  path: "/press-kit",
});

const QUICK_FACTS = [
  { label: "Terbentuk", value: "2000" },
  { label: "Genre", value: "Pop-Rock · Alternative" },
  { label: "Asal", value: "Bandung, Indonesia" },
  { label: "Bahasa", value: "Indonesia" },
  { label: "Album terjual", value: "9 juta+ keping" },
  { label: "Penghargaan", value: "3× AMI · 2× MTV Asia" },
];

export default function PressKitPage() {
  const breadcrumb = breadcrumbSchema([
    { name: "Beranda", href: "/" },
    { name: "Press Kit", href: "/press-kit" },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <PageHeader
        eyebrow="Press Kit"
        title="Materi resmi untuk media."
        description="Biografi, foto hi-res, dan logo pack siap pakai untuk redaksi, jurnalis, dan mitra media. Untuk permintaan khusus hubungi tim press kami secara langsung."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Press Kit" }]}
      />

      {/* Quick facts */}
      <section className="container-wide py-section grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <Reveal className="lg:col-span-5 space-y-5">
          <RevealItem>
            <p className="label-eyebrow flex items-center gap-3">
              <span className="editorial-rule" /> Tentang Singkat
            </p>
          </RevealItem>
          <RevealItem>
            <h2 className="font-display text-h2 leading-tight tracking-tight text-balance">
              Fakta cepat untuk redaksi.
            </h2>
          </RevealItem>
          <RevealItem className="text-body-lg text-muted text-pretty">
            <p>
              NOAH adalah salah satu band pop-rock paling berpengaruh di Indonesia.
              Bermula sebagai Peterpan pada tahun 2000, band ini berkembang menjadi
              NOAH pada 2012 dan tetap menjadi referensi utama industri musik tanah air.
            </p>
          </RevealItem>
          <RevealItem>
            <Button asChild>
              <Link href="/cerita-band">
                Cerita Lengkap Band <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </RevealItem>
        </Reveal>

        <Reveal className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
          {QUICK_FACTS.map((f) => (
            <RevealItem key={f.label} className="border-t-2 border-ink pt-4 space-y-1.5">
              <dt className="text-label uppercase tracking-[0.18em] text-muted-fg">{f.label}</dt>
              <dd className="font-display text-h3 leading-tight tracking-tight">{f.value}</dd>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      {/* Downloadable assets */}
      <section className="bg-paper-200/60 py-section border-y border-line">
        <div className="container-wide space-y-10">
          <SectionHeader
            eyebrow="Aset Resmi"
            title="Unduh & Pakai"
            description="Semua aset di bawah dirilis untuk penggunaan editorial dan jurnalistik. Untuk komersial, hubungi management."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {pressKitItems.map((item) => {
              const Icon = ICON_MAP[item.icon as keyof typeof ICON_MAP] ?? FileText;
              return (
                <Card key={item.id} className="p-6 sm:p-7 flex flex-col gap-5 h-full">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-paper-200 text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <p className="font-display text-h3 leading-tight tracking-tight">{item.title}</p>
                    <p className="text-body-sm text-muted mt-1">
                      {item.type} · {item.size}
                    </p>
                  </div>
                  <Button variant="secondary" size="sm" className="self-start">
                    <Download className="h-4 w-4" /> Download
                  </Button>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact + usage rules */}
      <section className="container-wide py-section grid grid-cols-1 lg:grid-cols-2 gap-10">
        <Card className="p-7 sm:p-9 space-y-6">
          <div className="flex items-start gap-3">
            <Mail className="h-5 w-5 text-brand mt-1 shrink-0" />
            <div>
              <p className="label-eyebrow">Press Inquiry</p>
              <h3 className="font-display text-h3 leading-tight tracking-tight mt-2">
                press@noah-band.com
              </h3>
              <p className="text-body-sm text-muted mt-2">
                Wawancara, permintaan foto khusus, dan akses press konser. Respon dalam 2×24 jam.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 pt-6 border-t border-line">
            <Music2 className="h-5 w-5 text-brand mt-1 shrink-0" />
            <div>
              <p className="label-eyebrow">Booking & Sync</p>
              <h3 className="font-display text-h3 leading-tight tracking-tight mt-2">
                {managementContact.email}
              </h3>
              <p className="text-body-sm text-muted mt-2">
                Festival, brand partnership, dan sinkronisasi musik untuk film/iklan.
              </p>
            </div>
          </div>
        </Card>

        <div className="space-y-5">
          <p className="label-eyebrow flex items-center gap-3">
            <span className="editorial-rule" /> Aturan Penggunaan
          </p>
          <h2 className="font-display text-h2 leading-tight tracking-tight">
            Beberapa hal yang perlu diperhatikan.
          </h2>
          <ul className="space-y-3 text-body text-ink/85">
            <li className="flex gap-3">
              <span className="text-brand mt-2 inline-block h-1 w-3 bg-brand shrink-0" />
              <span>
                Aset di press kit boleh digunakan untuk <strong>liputan editorial dan
                jurnalistik</strong>, dengan kredit ke NOAH Official.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-brand mt-2 inline-block h-1 w-3 bg-brand shrink-0" />
              <span>
                Untuk penggunaan komersial — iklan, merchandise pihak ketiga, atau
                modifikasi logo — wajib mendapatkan izin tertulis terlebih dahulu.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-brand mt-2 inline-block h-1 w-3 bg-brand shrink-0" />
              <span>
                Modifikasi logo NOAH (termasuk perubahan warna, proporsi, atau penambahan
                elemen) tidak diperbolehkan tanpa izin.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-brand mt-2 inline-block h-1 w-3 bg-brand shrink-0" />
              <span>
                Foto resmi yang dirilis dilengkapi dengan kredit fotografer yang harus
                tetap dicantumkan saat dipublikasikan.
              </span>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
