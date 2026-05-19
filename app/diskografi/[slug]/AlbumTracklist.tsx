"use client";

import { Pause, Play } from "lucide-react";
import { useAudioStore } from "@/store/audio-store";
import { formatDuration, cn } from "@/lib/utils";
import type { Album } from "@/data/albums";

type Props = { album: Album };

export function AlbumTracklist({ album }: Props) {
  const currentTrack = useAudioStore((s) => s.currentTrack);
  const isPlaying = useAudioStore((s) => s.isPlaying);
  const play = useAudioStore((s) => s.play);
  const togglePlay = useAudioStore((s) => s.togglePlay);

  const queue = album.tracks.map((t) => ({
    id: t.id,
    title: t.title,
    album: album.title,
    artist: album.era === "peterpan" ? "Peterpan" : "NOAH",
    duration: t.duration,
    cover: album.cover,
  }));

  const handleTrackClick = (idx: number) => {
    const track = queue[idx];
    if (currentTrack?.id === track.id) {
      togglePlay();
    } else {
      play(track, queue);
    }
  };

  const playAll = () => {
    play(queue[0], queue);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={playAll}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 text-label uppercase tracking-[0.18em] text-white hover:bg-brand-600 transition-colors cursor-pointer"
        >
          <Play className="h-4 w-4 fill-current" />
          Putar Semua
        </button>
      </div>
      <ol className="divide-y divide-line/80 border-y border-line">
        {album.tracks.map((t, i) => {
          const active = currentTrack?.id === t.id;
          return (
            <li
              key={t.id}
              className={cn(
                "group grid grid-cols-[2.5rem_1fr_auto_2.5rem] items-center gap-4 py-3 transition-colors cursor-pointer hover:bg-paper-200/60",
                active && "bg-paper-200/80"
              )}
              onClick={() => handleTrackClick(i)}
            >
              <span className="relative inline-flex items-center justify-center text-muted-fg tabular-nums">
                <span
                  className={cn(
                    "transition-opacity duration-200",
                    active ? "opacity-0" : "group-hover:opacity-0"
                  )}
                >
                  {(i + 1).toString().padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "absolute inset-0 flex items-center justify-center transition-opacity duration-200",
                    active ? "opacity-100 text-brand" : "opacity-0 group-hover:opacity-100"
                  )}
                >
                  {active && isPlaying ? (
                    <Pause className="h-4 w-4 fill-current" />
                  ) : (
                    <Play className="h-4 w-4 fill-current" />
                  )}
                </span>
              </span>
              <span
                className={cn(
                  "font-medium text-body truncate transition-colors",
                  active ? "text-brand" : "text-ink group-hover:text-ink"
                )}
              >
                {t.title}
              </span>
              <span className="text-body-sm text-muted-fg tabular-nums">
                {formatDuration(t.duration)}
              </span>
              <span aria-hidden="true" />
            </li>
          );
        })}
      </ol>
    </div>
  );
}
