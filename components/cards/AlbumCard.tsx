"use client";

import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { motion } from "framer-motion";
import { useAudioStore } from "@/store/audio-store";
import { Badge } from "@/components/ui/Badge";
import type { Album } from "@/data/albums";

type Props = { album: Album; index?: number };

export function AlbumCard({ album, index = 0 }: Props) {
  const play = useAudioStore((s) => s.play);
  const handlePlay = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    play(
      {
        id: album.tracks[0].id,
        title: album.tracks[0].title,
        album: album.title,
        artist: album.era === "peterpan" ? "Peterpan" : "NOAH",
        duration: album.tracks[0].duration,
        cover: album.cover,
      },
      album.tracks.map((t) => ({
        id: t.id,
        title: t.title,
        album: album.title,
        artist: album.era === "peterpan" ? "Peterpan" : "NOAH",
        duration: t.duration,
        cover: album.cover,
      }))
    );
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.04 }}
      className="group relative flex flex-col gap-4"
    >
      <Link
        href={`/diskografi/${album.slug}`}
        aria-label={`Lihat detail album ${album.title}`}
        className="relative aspect-square overflow-hidden rounded-md bg-ink-900 cursor-pointer"
      >
        <Image
          src={album.cover}
          alt={`Cover album ${album.title}`}
          fill
          sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-ink-900/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {album.badge && (
          <div className="absolute top-3 left-3">
            <Badge variant="brand">{album.badge}</Badge>
          </div>
        )}
        <button
          type="button"
          onClick={handlePlay}
          aria-label={`Putar ${album.title}`}
          className="absolute bottom-3 right-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink translate-y-2 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 hover:bg-brand hover:text-white cursor-pointer shadow-card"
        >
          <Play className="h-4 w-4 fill-current" />
        </button>
      </Link>
      <Link href={`/diskografi/${album.slug}`} className="space-y-1.5 cursor-pointer">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-h4 leading-tight tracking-tight text-balance group-hover:text-brand transition-colors">
            {album.title}
          </h3>
          <span className="shrink-0 text-label uppercase tracking-[0.18em] text-muted-fg">
            {album.year}
          </span>
        </div>
        <p className="text-body-sm text-muted">
          {album.type} · {album.trackCount} Tracks
        </p>
        <ul className="mt-2 space-y-1 text-body-sm text-ink/70">
          {album.tracks.slice(0, 3).map((t, i) => (
            <li key={t.id} className="flex items-baseline gap-2">
              <span className="text-muted-fg tabular-nums w-5">{i + 1}.</span>
              <span className="truncate">{t.title}</span>
            </li>
          ))}
        </ul>
      </Link>
    </motion.article>
  );
}
