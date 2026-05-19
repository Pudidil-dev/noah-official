import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, MapPin, Calendar, Award } from "lucide-react";
import { Reveal, RevealItem } from "@/components/animation/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EventCard } from "@/components/cards/EventCard";
import { archiveEvents } from "@/data/events";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return archiveEvents.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = archiveEvents.find((e) => e.slug === slug);
  if (!event) return buildMetadata({ title: "Event tidak ditemukan", noIndex: true });
  return buildMetadata({
    title: `${event.title} (${event.year})`,
    description: `${event.title} — ${event.cities.join(", ")}. ${event.story?.[0] ?? ""}`,
    path: `/tur-event/${event.slug}`,
    image: event.hero ?? event.cover,
  });
}

export default async function ArchiveEventDetailPage({ params }: Props) {
  const { slug } = await params;
  const event = archiveEvents.find((e) => e.slug === slug);
  if (!event) notFound();

  const others = archiveEvents.filter((e) => e.id !== event.id);
  const breadcrumb = breadcrumbSchema([
    { name: "Beranda", href: "/" },
    { name: "Tur & Event", href: "/tur-event" },
    { name: event.title, href: `/tur-event/${event.slug}` },
  ]);

  const eventSchema = {
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: event.title,
    startDate: `${event.year}-01-01`,
    location: event.cities.map((c) => ({ "@type": "Place", name: c })),
    performer: { "@type": "MusicGroup", name: "NOAH" },
    eventStatus: "https://schema.org/EventCompleted",
    image: event.hero ?? event.cover,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }} />

      {/* Cinematic hero */}
      <section className="relative min-h-[80svh] flex items-end overflow-hidden bg-ink-900 text-paper-100">
        <Image
          src={event.hero ?? event.cover}
          alt={event.title}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/30 via-ink-900/40 to-ink-900" />
        <div className="absolute inset-0 grain opacity-50" aria-hidden="true" />

        <div className="container-wide relative pb-20 lg:pb-28 pt-32 space-y-7">
          <Reveal staggerChildren={0.05} className="space-y-7">
            <RevealItem>
              <Link
                href="/tur-event"
                className="inline-flex items-center gap-2 text-label uppercase tracking-[0.18em] text-paper-100/70 hover:text-paper-100 transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Tur & Event
              </Link>
            </RevealItem>
            <RevealItem className="flex flex-wrap items-center gap-3">
              <Badge variant="brand">{event.flag}</Badge>
              <span className="inline-flex items-center gap-2 text-label uppercase tracking-[0.18em] text-paper-100/70">
                <Calendar className="h-3.5 w-3.5" /> {event.year}
              </span>
              <span className="inline-flex items-center gap-2 text-label uppercase tracking-[0.18em] text-paper-100/70">
                <MapPin className="h-3.5 w-3.5" /> {event.cities.length} kota
              </span>
            </RevealItem>
            <RevealItem>
              <h1 className="font-display text-h1 sm:text-display leading-[0.92] tracking-[-0.04em] max-w-[18ch] text-balance">
                {event.title}
              </h1>
            </RevealItem>
            <RevealItem className="flex flex-wrap gap-2">
              {event.cities.map((c) => (
                <span
                  key={c}
                  className="inline-flex items-center rounded-full border border-paper-100/30 bg-paper-100/5 backdrop-blur px-4 py-1.5 text-body-sm text-paper-100/85"
                >
                  {c}
                </span>
              ))}
            </RevealItem>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      {event.story && event.story.length > 0 && (
        <section className="container-wide py-section grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-4">
            <p className="label-eyebrow flex items-center gap-3">
              <span className="editorial-rule" /> Kronologi
            </p>
            <h2 className="font-display text-h2 leading-tight tracking-tight text-balance">
              Cerita di balik panggung.
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-7 max-w-prose">
            {event.story.map((para, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "text-body-lg sm:text-lead text-ink/90 leading-relaxed text-pretty first-letter:font-display first-letter:text-display first-letter:float-left first-letter:mr-3 first-letter:leading-[0.85] first-letter:text-brand"
                    : "text-body-lg text-ink/85 leading-relaxed text-pretty"
                }
              >
                {para}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* Highlights */}
      {event.highlights && event.highlights.length > 0 && (
        <section className="bg-ink-900 text-paper-100 py-section border-y border-line-dark">
          <div className="container-wide grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-4">
              <p className="label-eyebrow flex items-center gap-3 text-paper-100/70">
                <span className="editorial-rule bg-paper-100/70" /> Highlights
              </p>
              <h2 className="font-display text-h2 leading-tight tracking-tight">
                Yang membuat malam ini tak terlupakan.
              </h2>
            </div>
            <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {event.highlights.map((h, i) => (
                <li
                  key={h}
                  className="flex items-start gap-4 p-5 border border-line-dark rounded-md bg-ink-800/40 hover:border-brand transition-colors"
                >
                  <span className="font-display text-h3 leading-none text-brand tabular-nums shrink-0">
                    {(i + 1).toString().padStart(2, "0")}
                  </span>
                  <span className="text-body text-paper-100/90 leading-relaxed">{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Gallery + Setlist */}
      <section className="container-wide py-section grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {event.gallery && event.gallery.length > 0 && (
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-3">
              <p className="label-eyebrow flex items-center gap-3">
                <span className="editorial-rule" /> Galeri
              </p>
              <h2 className="font-display text-h2 leading-tight tracking-tight">Momen-momen pilihan.</h2>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {event.gallery.map((src, i) => (
                <div
                  key={src}
                  className={
                    "relative overflow-hidden rounded-md group bg-ink-900 " +
                    (i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]")
                  }
                >
                  <Image
                    src={src}
                    alt={`Galeri ${event.title} #${i + 1}`}
                    fill
                    sizes={i === 0 ? "(min-width:1024px) 60vw, 100vw" : "(min-width:1024px) 30vw, 50vw"}
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
        {event.setlistHighlights && event.setlistHighlights.length > 0 && (
          <aside className="lg:col-span-4 lg:sticky lg:top-32 space-y-6">
            <div className="space-y-3">
              <p className="label-eyebrow flex items-center gap-3">
                <Award className="h-3.5 w-3.5" /> Setlist Highlights
              </p>
              <h2 className="font-display text-h2 leading-tight tracking-tight">
                Lagu yang melekat.
              </h2>
            </div>
            <ol className="border-y border-line divide-y divide-line">
              {event.setlistHighlights.map((song, i) => (
                <li key={song} className="grid grid-cols-[2.5rem_1fr] items-baseline gap-3 py-4">
                  <span className="text-muted-fg tabular-nums text-body-sm">
                    {(i + 1).toString().padStart(2, "0")}
                  </span>
                  <span className="font-display text-h4 leading-tight tracking-tight">{song}</span>
                </li>
              ))}
            </ol>
          </aside>
        )}
      </section>

      {/* Other archive */}
      {others.length > 0 && (
        <section className="bg-paper-200/60 py-section border-t border-line">
          <div className="container-wide space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-3">
                <p className="label-eyebrow flex items-center gap-3">
                  <span className="editorial-rule" /> Arsip Lainnya
                </p>
                <h2 className="font-display text-h2 leading-tight tracking-tight">
                  Tur historis lainnya
                </h2>
              </div>
              <Button asChild variant="secondary">
                <Link href="/tur-event">
                  Semua Tur & Event <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="space-y-6">
              {others.map((e, i) => (
                <EventCard key={e.id} event={e} archive index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
