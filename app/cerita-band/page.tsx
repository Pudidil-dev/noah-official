import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Disc3, Globe, Heart, Medal, Star, Trophy } from "lucide-react";
import { Reveal, RevealItem } from "@/components/animation/Reveal";
import { CountUp } from "@/components/animation/CountUp";
import { PageHeader } from "@/components/layout/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Timeline } from "@/components/sections/Timeline";
import { MemberCard } from "@/components/cards/MemberCard";
import { buildMetadata } from "@/lib/seo";
import { members, milestones, achievements, inspirations } from "@/data/members";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Cerita Band",
  description:
    "Dari Topi, Peterpan, hingga NOAH — perjalanan band rock terlaris Indonesia yang mendefinisikan ulang musik pop-rock tanah air.",
  path: "/cerita-band",
});

const ICON_MAP = {
  Trophy,
  Star,
  Globe,
  Medal,
  Disc: Disc3,
  Heart,
} as const;

export default function CeritaBandPage() {
  const active = members.filter((m) => m.era === "active");
  const alumni = members.filter((m) => m.era === "alumni");
  const breadcrumb = breadcrumbSchema([
    { name: "Beranda", href: "/" },
    { name: "Cerita Band", href: "/cerita-band" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <PageHeader
        eyebrow="Cerita Band"
        title="Dari Peterpan ke NOAH."
        description="Sebuah narasi tentang ketekunan, evolusi, dan dedikasi tanpa henti pada karya seni — band yang telah mendefinisikan ulang musik pop-rock Indonesia."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Cerita Band" }]}
      />

      {/* Editorial intro */}
      <section className="container-wide py-section grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <Reveal className="lg:col-span-5 lg:sticky lg:top-32">
          <RevealItem className="relative aspect-[4/5] overflow-hidden rounded-md border-l-[3px] border-brand bg-paper-200">
            <Image
              src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1400&q=80&auto=format&fit=crop"
              alt="Potret hitam-putih sinematik para personil NOAH"
              fill
              sizes="(min-width:1024px) 40vw, 100vw"
              priority
              className="object-cover"
            />
          </RevealItem>
        </Reveal>
        <Reveal className="lg:col-span-7 space-y-7 max-w-prose">
          <RevealItem>
            <p className="text-body-lg sm:text-lead text-ink/90 leading-[1.7] text-pretty first-letter:font-display first-letter:text-display first-letter:float-left first-letter:mr-3 first-letter:leading-[0.85] first-letter:text-brand">
              Berawal dari panggung kecil sekolah di Bandung, perjalanan NOAH adalah
              narasi tentang ketekunan, evolusi, dan dedikasi tanpa henti pada karya
              seni. Sebelum dikenal sebagai raksasa industri musik Indonesia, benih
              kreatifitas ini muncul dari grup bernama <em>Topi</em> — sebuah band
              sekolah yang menjadi pondasi bagi apa yang nantinya akan mengguncang
              kancah musik nasional.
            </p>
          </RevealItem>
          <RevealItem className="text-body-lg text-muted leading-relaxed text-pretty">
            <p>
              Dengan penjualan lebih dari 9 juta keping album, transisi dari Peterpan
              menjadi NOAH bukan sekadar pergantian nama, melainkan sebuah re-inkarnasi
              artistik. Band ini telah melewati berbagai pasang surut industri, namun
              tetap menjaga otentisitas musik yang hangat dan lirik yang menyentuh
              jiwa jutaan penggemar lintas generasi.
            </p>
          </RevealItem>
          <RevealItem className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-line">
            <Stat label="Albums Sold" value="9 jt+" />
            <Stat label="Singles Hits" value="40+" />
            <Stat label="Tahun Berkarya" value="24" />
          </RevealItem>
        </Reveal>
      </section>

      {/* Milestones timeline */}
      <section className="bg-paper-200/60 py-section">
        <div className="container-wide">
          <SectionHeader
            eyebrow="Perjalanan"
            title="Milestones"
            description="Tonggak-tonggak penting yang membentuk siapa NOAH hari ini."
            align="center"
            className="mb-16 lg:mb-20"
          />
          <Timeline items={milestones} />
        </div>
      </section>

      {/* Active members */}
      <section className="container-wide py-section">
        <SectionHeader
          eyebrow="Personil"
          title="Kenali Anggota"
          description="Tiga sosok yang menjaga harmoni NOAH tetap menyala — masing-masing dengan peran yang tak tergantikan."
          className="mb-12 lg:mb-16"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {active.map((m, i) => (
            <MemberCard key={m.id} member={m} index={i} />
          ))}
        </div>
      </section>

      {/* Alumni */}
      <section className="container-wide pb-section">
        <SectionHeader
          eyebrow="Alumni & Sahabat"
          title="Mereka yang Membentuk Sejarah"
          className="mb-12"
        />
        <Reveal className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {alumni.map((m, i) => (
            <RevealItem key={m.id} className="space-y-3" data-index={i}>
              <Link
                href={`/cerita-band/${m.slug}`}
                aria-label={`Lihat detail ${m.name}`}
                className="block group cursor-pointer"
              >
                <div className="aspect-[3/4] relative overflow-hidden rounded-md bg-paper-200">
                  <img
                    src={m.image}
                    alt={`${m.name} — ${m.role}`}
                    className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>
                <div className="mt-3">
                  <p className="font-medium text-body group-hover:text-brand transition-colors">{m.name}</p>
                  <p className="text-body-sm text-muted">{m.role}</p>
                </div>
              </Link>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      {/* Achievements - dark band */}
      <section className="bg-ink-900 text-paper-100 py-section relative overflow-hidden">
        <div className="absolute inset-0 bg-spotlight opacity-40" aria-hidden="true" />
        <div className="container-wide relative">
          <SectionHeader
            eyebrow="Prestasi"
            title="Penghargaan & Pencapaian"
            description="Dari panggung lokal hingga panggung Asia — ratusan momen yang dirayakan bersama jutaan pendengar."
            align="center"
            className="mb-16 lg:mb-20 [&_.editorial-rule]:bg-paper-100/70 [&_.label-eyebrow]:text-paper-100/70 [&_h2]:text-paper-100 [&_p]:text-paper-100/70"
          />
          <Reveal className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {achievements.map((a) => {
              const Icon = ICON_MAP[a.icon as keyof typeof ICON_MAP] ?? Trophy;
              const numericPart = a.value.match(/[\d.]+/);
              const numeric = numericPart ? parseFloat(numericPart[0]) : null;
              const suffix = a.value.replace(/^[\d.]+/, "");
              return (
                <RevealItem
                  key={a.label}
                  className="flex flex-col items-center text-center gap-3 py-6 px-4 border border-line-dark rounded-md bg-ink-800/40 hover:border-brand transition-colors"
                >
                  <Icon className="h-7 w-7 text-brand" />
                  {numeric != null ? (
                    <CountUp
                      to={numeric}
                      suffix={suffix}
                      className="font-display text-h2 leading-none tracking-tight tabular-nums"
                    />
                  ) : (
                    <span className="font-display text-h2 leading-none tracking-tight tabular-nums">
                      {a.value}
                    </span>
                  )}
                  <span className="text-label uppercase tracking-[0.18em] text-paper-100/60">
                    {a.label}
                  </span>
                </RevealItem>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* Influence & Legacy */}
      <section className="container-wide py-section">
        <SectionHeader
          eyebrow="Pengaruh & Warisan"
          title="Roots & Inspiration"
          description="Dari rock alternatif Seattle hingga arena rock global — pengaruh yang membentuk DNA musikal NOAH."
          className="mb-10 lg:mb-12"
        />
        <Reveal className="flex flex-wrap gap-3">
          {inspirations.map((label) => (
            <RevealItem key={label}>
              <span className="inline-flex items-center rounded-full border border-line bg-white px-5 py-2.5 text-body-sm font-medium text-ink hover:border-brand hover:text-brand transition-colors cursor-default">
                {label}
              </span>
            </RevealItem>
          ))}
        </Reveal>
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <h3 className="font-display text-h2 leading-tight tracking-tight text-balance">
              The Evolution
            </h3>
          </div>
          <p className="lg:col-span-5 text-body-lg text-muted leading-relaxed text-pretty">
            Musik NOAH telah berevolusi dari rock alternatif mentah di akhir 90-an
            menjadi suara yang lebih dipoles dan kaya akan nuansa elektronik. Pengaruh
            dari band-band arena rock global diterjemahkan ke dalam rasa lokal yang
            unik, menciptakan <em>Sound of Indonesia</em> yang modern namun tetap
            memiliki kedalaman lirik yang puitis.
          </p>
        </div>
      </section>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <p className="font-display text-h2 leading-none tracking-tight tabular-nums">{value}</p>
      <p className="text-label uppercase tracking-[0.18em] text-muted-fg">{label}</p>
    </div>
  );
}
