import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, Download, FileText, ImageIcon, PlayCircle } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { NewsCard } from "@/components/cards/NewsCard";
import { Reveal, RevealItem } from "@/components/animation/Reveal";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { news, mediaItems, galleryImages, pressKitItems } from "@/data/news";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

const ICON_MAP = { FileText, Images: ImageIcon, BadgeCheck } as const;

export const metadata: Metadata = buildMetadata({
  title: "Berita & Media",
  description:
    "Berita terbaru, behind the scenes, galeri foto, dan press kit resmi NOAH.",
  path: "/berita-media",
});

export default function BeritaMediaPage() {
  const breadcrumb = breadcrumbSchema([
    { name: "Beranda", href: "/" },
    { name: "Berita & Media", href: "/berita-media" },
  ]);
  const [featured, ...rest] = news;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <PageHeader
        eyebrow="Berita & Media"
        title="Sorotan, kabar, dan dokumentasi NOAH."
        description="Pengumuman resmi, kolaborasi, behind the scenes, dan kumpulan foto editorial dari perjalanan musikal NOAH."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Berita & Media" }]}
      />

      {/* Featured — tighter top spacing so the article shows up close to the page header */}
      <section className="container-wide pt-12 lg:pt-16 pb-12 lg:pb-16">
        <NewsCard article={featured} variant="featured" />
      </section>

      {/* Latest grid */}
      <section className="container-wide pb-section">
        <SectionHeader
          eyebrow="Berita Terbaru"
          title="Kabar Tepat Waktu"
          className="mb-12"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {rest.map((article, i) => (
            <NewsCard key={article.id} article={article} index={i} />
          ))}
        </div>
        <div className="mt-12 flex items-center justify-center gap-2 text-label uppercase tracking-[0.18em]">
          <button className="h-10 w-10 rounded-full bg-brand text-white">1</button>
          <button className="h-10 w-10 rounded-full hover:bg-paper-200 cursor-pointer transition-colors">2</button>
          <button className="h-10 w-10 rounded-full hover:bg-paper-200 cursor-pointer transition-colors">3</button>
          <button className="h-10 px-5 rounded-full hover:bg-paper-200 cursor-pointer transition-colors">Next →</button>
        </div>
      </section>

      {/* Behind the scenes */}
      <section className="bg-ink-900 text-paper-100 py-section border-y border-line-dark">
        <div className="container-wide">
          <SectionHeader
            eyebrow="Di Balik Layar"
            title="Behind The Scenes"
            description="Sesi rekaman, momen backstage, dan dokumentasi proses kreatif yang jarang terlihat."
            className="mb-12 [&_.editorial-rule]:bg-paper-100/70 [&_.label-eyebrow]:text-paper-100/70 [&_h2]:text-paper-100 [&_p]:text-paper-100/70"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mediaItems.map((m) => (
              <Reveal key={m.id} className="group">
                <RevealItem className="relative aspect-[4/5] overflow-hidden rounded-md cursor-pointer">
                  <Image
                    src={m.thumb}
                    alt={m.title}
                    fill
                    sizes="(min-width:768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/30 to-transparent" />
                  {m.type === "video" && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-paper-100/15 backdrop-blur border border-paper-100/30 text-paper-100 group-hover:bg-brand group-hover:border-brand transition-colors">
                        <PlayCircle className="h-7 w-7" />
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="text-label uppercase tracking-[0.18em] text-paper-100/65">
                      {m.type === "video" ? "Video" : "Foto"}
                    </p>
                    <h3 className="font-display text-h3 leading-tight tracking-tight">{m.title}</h3>
                    <p className="text-body-sm text-paper-100/65 mt-1">{m.caption}</p>
                  </div>
                </RevealItem>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="container-wide py-section">
        <SectionHeader
          eyebrow="Galeri Foto"
          title="Momen-momen Pilihan"
          className="mb-12"
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {galleryImages.map((src, i) => (
            <div
              key={src}
              className={
                "relative overflow-hidden rounded-md group " +
                (i % 7 === 0 ? "row-span-2 aspect-[3/4]" : "aspect-square")
              }
            >
              <Image
                src={src}
                alt={`Galeri foto ${i + 1}`}
                fill
                sizes="(min-width:768px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Press kit */}
      <section id="press" className="bg-paper-200/60 py-section border-t border-line">
        <div className="container-wide grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-32">
            <p className="label-eyebrow flex items-center gap-3">
              <span className="editorial-rule" /> Press Kit & Sumber Media
            </p>
            <h2 className="font-display text-h2 sm:text-h1 leading-[1.05] tracking-tight text-balance">
              Materi resmi untuk media.
            </h2>
            <p className="text-body-lg text-muted text-pretty">
              Untuk permintaan media khusus, hubungi{" "}
              <a href="mailto:press@noah-band.com" className="text-brand hover:underline">
                press@noah-band.com
              </a>
              .
            </p>
          </div>
          <div className="lg:col-span-7 space-y-4">
            {pressKitItems.map((item) => {
              const Icon = ICON_MAP[item.icon as keyof typeof ICON_MAP] ?? FileText;
              return (
                <Card key={item.id} className="p-5 sm:p-6 flex items-center justify-between gap-5">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-paper-200 text-brand">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display text-h4 leading-none tracking-tight">{item.title}</p>
                      <p className="text-body-sm text-muted mt-1">
                        {item.type} · {item.size}
                      </p>
                    </div>
                  </div>
                  <Button variant="secondary" size="sm">
                    <Download className="h-4 w-4" /> Download
                  </Button>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
