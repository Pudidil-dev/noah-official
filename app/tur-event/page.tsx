import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertCircle,
  CalendarOff,
  Download,
  FileText,
  Mail,
  Phone,
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal, RevealItem } from "@/components/animation/Reveal";
import { EventCard } from "@/components/cards/EventCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Card, CardAccent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { BookingForm } from "@/components/forms/BookingForm";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/Accordion";
import {
  archiveEvents,
  events,
  hiatusInfo,
  managementContact,
} from "@/data/events";
import { breadcrumbSchema, eventListSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { formatDateID } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Tur & Event",
  description:
    "Konser mendatang, arsip event historic, setlist, booking inquiry, dan technical rider NOAH.",
  path: "/tur-event",
});

export default function TurEventPage() {
  const breadcrumb = breadcrumbSchema([
    { name: "Beranda", href: "/" },
    { name: "Tur & Event", href: "/tur-event" },
  ]);
  const eventList = eventListSchema();
  const setlistEvent = events[0];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventList) }} />
      <PageHeader
        eyebrow="Tur & Event"
        title="Panggung yang sedang istirahat — sejenak."
        description="Sambil menunggu comeback show, jelajahi arsip tur historic, setlist legendaris, dan booking khusus untuk event Anda."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Tur & Event" }]}
      />

      {/* Hiatus alert banner */}
      <section className="container-wide pt-6 lg:pt-8">
        <div className="relative overflow-hidden rounded-md border border-brand/30 bg-brand/5">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(200,16,46,0.15),transparent_60%)]" aria-hidden="true" />
          <div className="relative grid grid-cols-1 md:grid-cols-[auto_1fr_auto] items-center gap-5 p-5 sm:p-6">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white">
              <AlertCircle className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <p className="label-eyebrow text-brand">Pengumuman Resmi</p>
              <p className="font-display text-h4 sm:text-h3 leading-tight tracking-tight text-balance">
                NOAH sedang hiatus sejak {hiatusInfo.since}
              </p>
              <p className="text-body-sm text-muted">{hiatusInfo.message}</p>
            </div>
            <div className="md:max-w-md w-full">
              <NewsletterForm ctaLabel="Beritahu Saya" />
            </div>
          </div>
        </div>
      </section>

      {/* Empty upcoming — direct, no redundant section header (page H1 already covers it) */}
      <section className="container-wide pt-12 lg:pt-16 pb-section">
        <EmptyState
          icon={<CalendarOff className="h-6 w-6" />}
          title="Belum ada konser yang dijadwalkan."
          description="Saat panggung kembali menyala, kamu yang pertama tahu. Sementara itu, jelajah arsip tur historis di bawah atau daftarkan email di newsletter eksklusif Sahabat NOAH."
          action={
            <Button asChild variant="secondary">
              <Link href="#archive">Jelajah Arsip Event</Link>
            </Button>
          }
        />
      </section>

      {/* Newsletter exclusive */}
      <section id="newsletter" className="bg-paper-200/60 py-section border-y border-line">
        <div className="container-wide grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="label-eyebrow flex items-center gap-3">
              <span className="editorial-rule" /> Newsletter Eksklusif
            </p>
            <h2 className="font-display text-h2 sm:text-h1 leading-[1.05] tracking-tight text-balance">
              Sahabat NOAH dapat info paling awal.
            </h2>
            <p className="max-w-prose text-body-lg text-muted text-pretty">
              Pre-sale tiket, kejutan reuni, kolaborasi spesial — semua dimulai dari email
              kamu yang terdaftar.
            </p>
          </div>
          <div className="lg:col-span-5">
            <NewsletterForm />
          </div>
        </div>
      </section>

      {/* Archive */}
      <section id="archive" className="container-wide py-section space-y-12">
        <SectionHeader
          eyebrow="Daftar Arsip Event"
          title="Tonggak Tur Bersejarah"
          description="Tur-tur ikonik yang menulis sejarah sendiri di catatan musik Indonesia."
        />
        <div className="space-y-6">
          {archiveEvents.map((e, i) => (
            <EventCard key={e.id} event={e} archive index={i} />
          ))}
        </div>
      </section>

      {/* Setlist Accordion */}
      <section id="setlist" className="bg-paper-200/60 py-section border-y border-line">
        <div className="container-wide grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-5">
            <p className="label-eyebrow flex items-center gap-3">
              <span className="editorial-rule" /> Arsip Setlist
            </p>
            <h2 className="font-display text-h2 sm:text-h1 leading-[1.05] tracking-tight text-balance">
              Setlist The Great Journey
            </h2>
            <p className="text-body-lg text-muted text-pretty">
              Setiap show punya cerita. Buka satu per satu untuk mengenang lagi.
            </p>
            {setlistEvent.guest && (
              <p className="text-body-sm text-muted">
                <span className="text-ink/80 font-medium">Guest:</span> {setlistEvent.guest}
              </p>
            )}
            <div className="text-body-sm text-muted space-y-1">
              <p>{setlistEvent.venue}</p>
              <p>{formatDateID(setlistEvent.date)}</p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Accordion type="single" collapsible defaultValue="great-journey-2023">
              <AccordionItem value="great-journey-2023">
                <AccordionTrigger>
                  <div className="text-left">
                    <p className="text-label uppercase tracking-[0.18em] text-brand">2023</p>
                    <p className="font-display text-h3 leading-tight tracking-tight">
                      The Great Journey of NOAH — Jakarta
                    </p>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <Reveal staggerChildren={0.04} className="space-y-6 mt-2">
                    {setlistEvent.setlist?.map((sec) => (
                      <RevealItem key={sec.title} className="space-y-2">
                        <p className="label-eyebrow">{sec.title}</p>
                        <ol className="text-body text-ink/85 leading-relaxed">
                          {sec.songs.map((song, i) => (
                            <li key={song} className="flex gap-3 py-1.5 border-b border-line/60 last:border-b-0">
                              <span className="text-muted-fg tabular-nums w-8">{(i + 1).toString().padStart(2, "0")}</span>
                              <span>{song}</span>
                            </li>
                          ))}
                        </ol>
                      </RevealItem>
                    ))}
                  </Reveal>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="us-tour-2015">
                <AccordionTrigger>
                  <div className="text-left">
                    <p className="text-label uppercase tracking-[0.18em] text-brand">2015</p>
                    <p className="font-display text-h3 leading-tight tracking-tight">
                      World Tour — Los Angeles (USA)
                    </p>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-body text-muted">
                    Setlist arsip akan tersedia segera.
                  </p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="asia-2007">
                <AccordionTrigger>
                  <div className="text-left">
                    <p className="text-label uppercase tracking-[0.18em] text-brand">2007</p>
                    <p className="font-display text-h3 leading-tight tracking-tight">
                      Asia Song Festival — Busan (Korea)
                    </p>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-body text-muted">
                    Setlist arsip akan tersedia segera.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Booking Inquiry */}
      <section className="container-wide py-section grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-7 space-y-8">
          <SectionHeader
            eyebrow="Booking & Inquiry"
            title="Untuk Festival, Korporat, dan Acara Privat"
            description="Inquiry akan diteruskan ke management. Mohon berikan detail sebanyak mungkin."
          />
          <BookingForm />
        </div>
        <aside className="lg:col-span-5 space-y-6">
          <Card className="p-7">
            <h3 className="font-display text-h3 leading-tight tracking-tight">Informasi Kontak Management</h3>
            <ul className="mt-5 space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-brand mt-0.5 shrink-0" />
                <div>
                  <p className="text-label uppercase tracking-[0.18em] text-muted-fg">Email Inquiry</p>
                  <a
                    href={`mailto:${managementContact.email}`}
                    className="text-body font-medium hover:text-brand transition-colors"
                  >
                    {managementContact.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-brand mt-0.5 shrink-0" />
                <div>
                  <p className="text-label uppercase tracking-[0.18em] text-muted-fg">Telepon / WhatsApp</p>
                  <p className="text-body font-medium">{managementContact.phone}</p>
                </div>
              </li>
            </ul>
          </Card>
          <CardAccent className="p-7 space-y-4">
            <div className="flex items-start gap-3">
              <FileText className="h-5 w-5 text-brand mt-0.5 shrink-0" />
              <div>
                <h3 className="font-display text-h3 leading-tight tracking-tight">Technical Rider</h3>
                <p className="text-body-sm text-muted mt-1">
                  Unduh dokumen kebutuhan teknis (Audio, Lighting, Stage Layout) untuk
                  penyelenggaraan konser NOAH.
                </p>
              </div>
            </div>
            <Button asChild variant="dark">
              <a href={managementContact.riderUrl} target="_blank" rel="noopener noreferrer">
                <Download className="h-4 w-4" />
                Download Technical Rider (PDF)
              </a>
            </Button>
          </CardAccent>
        </aside>
      </section>
    </>
  );
}
