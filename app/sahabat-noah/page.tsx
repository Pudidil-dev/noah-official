import type { Metadata } from "next";
import { Quote, Users } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal, RevealItem } from "@/components/animation/Reveal";
import { CountUp } from "@/components/animation/CountUp";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ChapterCard } from "@/components/cards/ChapterCard";
import { CommunityEventCard } from "@/components/cards/CommunityEventCard";
import { FanArtworkCard } from "@/components/cards/FanArtworkCard";
import { SubmissionForm } from "@/components/forms/SubmissionForm";
import { chapters, communityEvents, communityStats, fanArtworks, stories } from "@/data/community";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Sahabat NOAH",
  description:
    "Komunitas resmi penggemar NOAH. 50.000+ anggota di 32 chapter regional. Cerita, fan art, dan event komunitas.",
  path: "/sahabat-noah",
});

export default function SahabatPage() {
  const breadcrumb = breadcrumbSchema([
    { name: "Beranda", href: "/" },
    { name: "Sahabat NOAH", href: "/sahabat-noah" },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      {/* Red hero */}
      <section className="relative pt-28 lg:pt-32 pb-12 lg:pb-16 bg-brand text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.15),transparent_60%)]" aria-hidden="true" />
        <div className="absolute inset-0 grain opacity-40" aria-hidden="true" />
        <div className="container-wide relative space-y-8">
          <Reveal className="space-y-5 max-w-3xl">
            <RevealItem>
              <p className="text-label uppercase tracking-[0.32em] text-white/75">Komunitas Resmi</p>
            </RevealItem>
            <RevealItem>
              <h1 className="font-display text-h1 leading-[1.02] tracking-[-0.025em] text-balance">
                Gabung Sahabat NOAH.
              </h1>
            </RevealItem>
            <RevealItem className="text-body lg:text-body-lg text-white/85 max-w-2xl text-pretty">
              <p>
                Terhubung dengan sesama Sahabat di seluruh Indonesia dan dapatkan akses
                eksklusif konten band kesayanganmu.
              </p>
            </RevealItem>
            <RevealItem className="flex flex-wrap gap-3 pt-1">
              <Button asChild variant="dark">
                <a href="#submit">Daftar Sekarang</a>
              </Button>
              <Button asChild variant="ghost" className="text-white hover:text-white hover:bg-white/10 border-white/30 border">
                <a href="#chapters">Lihat Chapter</a>
              </Button>
            </RevealItem>
          </Reveal>
          <Reveal className="grid grid-cols-3 gap-6 sm:gap-12 max-w-2xl pt-6 border-t border-white/20">
            {communityStats.map((s) => {
              const numericPart = s.value.match(/[\d.]+/);
              const n = numericPart ? parseFloat(numericPart[0]) : null;
              const suffix = s.value.replace(/^[\d.]+/, "");
              return (
                <RevealItem key={s.label}>
                  {n != null ? (
                    <CountUp
                      to={n}
                      suffix={suffix}
                      className="font-display text-h2 leading-none tracking-tight tabular-nums"
                    />
                  ) : (
                    <span className="font-display text-h2 leading-none tracking-tight tabular-nums">
                      {s.value}
                    </span>
                  )}
                  <p className="mt-2 text-label uppercase tracking-[0.18em] text-white/70">{s.label}</p>
                </RevealItem>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* Stories */}
      <section className="container-wide py-section">
        <SectionHeader
          eyebrow="Cerita Sahabat"
          title="Kisah dari Hati Pendengar"
          description="Setiap Sahabat NOAH punya cerita. Ini adalah sebagian dari mereka."
          className="mb-12 lg:mb-16"
        />
        <Reveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stories.map((s) => (
            <RevealItem key={s.id}>
              <Card className="p-6 sm:p-7 h-full flex flex-col gap-5">
                <Quote className="h-6 w-6 text-brand opacity-60" />
                <blockquote className="text-body sm:text-body-lg text-ink/85 italic leading-relaxed flex-1">
                  "{s.quote}"
                </blockquote>
                <footer className="flex items-center gap-3 pt-3 border-t border-line">
                  <span className="block h-10 w-10 rounded-full bg-paper-200 overflow-hidden">
                    <img src={s.avatar} alt={s.name} className="h-full w-full object-cover" />
                  </span>
                  <div>
                    <p className="font-medium text-body">{s.name}</p>
                    <p className="text-body-sm text-muted">{s.city}</p>
                  </div>
                </footer>
              </Card>
            </RevealItem>
          ))}
        </Reveal>
        <div className="mt-12 flex justify-center">
          <Button asChild variant="secondary">
            <a href="#submit">Bagikan Ceritamu</a>
          </Button>
        </div>
      </section>

      {/* Fan artworks */}
      <section className="bg-paper-200/60 py-section border-y border-line">
        <div className="container-wide">
          <SectionHeader
            eyebrow="Karya Sahabat"
            title="Fan Art & Cover Song"
            description="Karya kreatif terpilih dari komunitas Sahabat NOAH di seluruh Indonesia."
            className="mb-12 lg:mb-16"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {fanArtworks.map((f, i) => (
              <FanArtworkCard key={f.id} item={f} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section id="chapters" className="container-wide py-section">
        <SectionHeader
          eyebrow="Chapter Regional"
          title="Indonesia, dari Sabang sampai Merauke"
          description="32 chapter aktif menjaga semangat NOAH tetap berdetak di kota masing-masing."
          className="mb-12 lg:mb-16"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {chapters.map((c, i) => (
            <ChapterCard key={c.id} chapter={c} index={i} />
          ))}
        </div>
      </section>

      {/* Community events */}
      <section className="bg-paper-200/60 py-section border-y border-line">
        <div className="container-wide">
          <SectionHeader
            eyebrow="Event Komunitas"
            title="Bertemu, Berbagi, Berkarya"
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {communityEvents.map((e, i) => (
              <CommunityEventCard key={e.id} event={e} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Submission form */}
      <section id="submit" className="container-wide py-section grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-32">
          <p className="label-eyebrow flex items-center gap-3">
            <span className="editorial-rule" /> Kontribusi
          </p>
          <h2 className="font-display text-h2 sm:text-h1 leading-[1.05] tracking-tight text-balance">
            Kirim Cerita atau Karyamu
          </h2>
          <p className="text-body-lg text-muted text-pretty">
            Cerita personal, fan art, atau cover song — semua punya tempat di komunitas
            ini. Tim moderator akan meninjau dalam 3-5 hari.
          </p>
          <div className="flex items-center gap-3 text-body-sm text-muted">
            <Users className="h-4 w-4 text-brand" />
            Bergabunglah bersama 50K+ Sahabat NOAH lainnya.
          </div>
        </div>
        <div className="lg:col-span-7">
          <SubmissionForm />
        </div>
      </section>
    </>
  );
}
