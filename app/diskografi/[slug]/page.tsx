import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Disc3 } from "lucide-react";
import { Reveal, RevealItem } from "@/components/animation/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { AlbumCard } from "@/components/cards/AlbumCard";
import { albums } from "@/data/albums";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { AlbumTracklist } from "./AlbumTracklist";
import Image from "next/image";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return albums.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const album = albums.find((a) => a.slug === slug);
  if (!album) return buildMetadata({ title: "Album tidak ditemukan", noIndex: true });
  return buildMetadata({
    title: album.title,
    description: `${album.title} (${album.year}) — ${album.type} oleh ${album.era === "peterpan" ? "Peterpan" : "NOAH"}. ${album.description}`,
    path: `/diskografi/${album.slug}`,
    image: album.cover,
    type: "music.album",
  });
}

export default async function AlbumDetailPage({ params }: Props) {
  const { slug } = await params;
  const album = albums.find((a) => a.slug === slug);
  if (!album) notFound();

  const totalSeconds = album.tracks.reduce((sum, t) => sum + t.duration, 0);
  const totalMinutes = Math.round(totalSeconds / 60);
  const related = albums.filter((a) => a.id !== album.id && a.era === album.era).slice(0, 3);
  const fallback = albums.filter((a) => a.id !== album.id).slice(0, 3);
  const relatedFinal = related.length >= 3 ? related : fallback;

  const breadcrumb = breadcrumbSchema([
    { name: "Beranda", href: "/" },
    { name: "Diskografi", href: "/diskografi" },
    { name: album.title, href: `/diskografi/${album.slug}` },
  ]);

  const albumSchema = {
    "@context": "https://schema.org",
    "@type": "MusicAlbum",
    name: album.title,
    datePublished: String(album.year),
    numTracks: album.trackCount,
    albumProductionType: album.type,
    byArtist: {
      "@type": "MusicGroup",
      name: album.era === "peterpan" ? "Peterpan" : "NOAH",
    },
    track: album.tracks.map((t, i) => ({
      "@type": "MusicRecording",
      name: t.title,
      duration: `PT${Math.floor(t.duration / 60)}M${t.duration % 60}S`,
      position: i + 1,
    })),
    image: album.cover,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(albumSchema) }} />

      {/* Hero — split image + meta */}
      <section className="relative pt-28 lg:pt-36 pb-section bg-paper border-b border-line">
        <div className="container-wide grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <Link
              href="/diskografi"
              className="inline-flex items-center gap-2 text-label uppercase tracking-[0.18em] text-muted hover:text-brand transition-colors mb-6"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Diskografi
            </Link>
            <Reveal>
              <RevealItem className="relative aspect-square overflow-hidden rounded-md bg-ink-900 shadow-card">
                <Image
                  src={album.cover}
                  alt={`Cover album ${album.title}`}
                  fill
                  sizes="(min-width:1024px) 40vw, 100vw"
                  priority
                  className="object-cover"
                />
                {album.badge && (
                  <div className="absolute top-4 left-4">
                    <Badge variant="brand">{album.badge}</Badge>
                  </div>
                )}
              </RevealItem>
            </Reveal>
          </div>
          <div className="lg:col-span-7 space-y-6 lg:pt-12">
            <Reveal staggerChildren={0.05} className="space-y-6">
              <RevealItem className="flex flex-wrap items-center gap-3">
                <Badge variant="muted">{album.type}</Badge>
                <span className="text-label uppercase tracking-[0.18em] text-muted-fg">
                  {album.era === "peterpan" ? "Era Peterpan" : "Era NOAH"} · {album.year}
                </span>
              </RevealItem>
              <RevealItem>
                <h1 className="font-display text-h1 sm:text-display leading-[0.96] tracking-[-0.03em] text-balance">
                  {album.title}
                </h1>
              </RevealItem>
              <RevealItem className="text-body-lg sm:text-lead text-muted leading-relaxed text-pretty max-w-prose">
                <p>{album.description}</p>
              </RevealItem>
              <RevealItem className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-line max-w-md">
                <Stat label="Tracks" value={String(album.trackCount)} />
                <Stat label="Durasi" value={`${totalMinutes} mnt`} />
                <Stat label="Tahun" value={String(album.year)} />
              </RevealItem>
              <RevealItem>
                <AlbumTracklist album={album} />
              </RevealItem>
              <RevealItem className="space-y-3 pt-4">
                <p className="label-eyebrow">Streaming</p>
                <div className="flex flex-wrap gap-2">
                  {album.streaming.spotify && <StreamLink label="Spotify" href={album.streaming.spotify} />}
                  {album.streaming.apple && <StreamLink label="Apple Music" href={album.streaming.apple} />}
                  {album.streaming.youtube && <StreamLink label="YouTube Music" href={album.streaming.youtube} />}
                  {album.streaming.deezer && <StreamLink label="Deezer" href={album.streaming.deezer} />}
                </div>
              </RevealItem>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Related albums */}
      {relatedFinal.length > 0 && (
        <section className="container-wide py-section">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <p className="label-eyebrow flex items-center gap-3">
                <span className="editorial-rule" /> Lainnya dari{" "}
                {album.era === "peterpan" ? "Peterpan" : "NOAH"}
              </p>
              <h2 className="font-display text-h2 leading-tight tracking-tight flex items-center gap-3">
                <Disc3 className="h-7 w-7 text-brand" />
                Album Terkait
              </h2>
            </div>
            <Button asChild variant="secondary">
              <Link href="/diskografi">
                Semua Album <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {relatedFinal.map((a, i) => (
              <AlbumCard key={a.id} album={a} index={i} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <p className="font-display text-h3 leading-none tracking-tight tabular-nums">{value}</p>
      <p className="text-label uppercase tracking-[0.18em] text-muted-fg">{label}</p>
    </div>
  );
}

function StreamLink({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-10 items-center rounded-full border border-line bg-white px-4 text-label uppercase tracking-[0.18em] text-ink hover:border-brand hover:text-brand transition-colors cursor-pointer"
    >
      {label}
    </a>
  );
}
