"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ListMusic,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  X,
} from "lucide-react";
import { useAudioStore } from "@/store/audio-store";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";
import { formatDuration, cn } from "@/lib/utils";

type Props = {
  /** When true, renders a slimmer floating bar (used on home page hero). */
  variant?: "sticky" | "floating";
};

export function AudioPlayer({ variant = "sticky" }: Props) {
  const { currentTrack, isPlaying, togglePlay, next, prev, progress, seek } = useAudioPlayer();
  const stop = useAudioStore((s) => s.stop);
  const setVolume = useAudioStore((s) => s.setVolume);
  const volume = useAudioStore((s) => s.volume);
  const containerRef = useRef<HTMLDivElement>(null);

  // Keyboard shortcuts (space, arrows)
  useEffect(() => {
    if (!currentTrack) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(tag)) return;
      if (e.code === "Space") {
        e.preventDefault();
        togglePlay();
      } else if (e.code === "ArrowRight") {
        next();
      } else if (e.code === "ArrowLeft") {
        prev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [currentTrack, togglePlay, next, prev]);

  return (
    <AnimatePresence>
      {currentTrack && (
        <motion.div
          ref={containerRef}
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "fixed inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4 z-40",
            variant === "floating" ? "max-w-md mx-auto" : ""
          )}
          role="region"
          aria-label="Pemutar musik"
        >
          <div className="relative overflow-hidden bg-ink-900 border border-ink-600 rounded-md text-white shadow-[0_18px_70px_-18px_rgba(0,0,0,0.75)]">
            <div className="absolute top-0 inset-x-0 h-1 bg-ink-600 overflow-hidden">
              <motion.div
                className="h-full bg-brand origin-left"
                style={{
                  scaleX: currentTrack.duration ? progress / currentTrack.duration : 0,
                }}
                transition={{ duration: 0.1 }}
              />
            </div>

            <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 sm:gap-5 px-3 sm:px-5 py-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded bg-ink-700 ring-1 ring-white/15">
                  {currentTrack.cover ? (
                    <Image
                      src={currentTrack.cover}
                      alt={currentTrack.album}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-ink-700 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/70">
                      NOAH
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-label uppercase tracking-[0.18em] text-white/75 flex items-center gap-2">
                    Now Playing
                    {currentTrack.soundcloudUrl && (
                      <a
                        href={currentTrack.soundcloudUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-brand text-white px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] hover:bg-brand-600 transition-colors"
                        title="Mendengarkan via SoundCloud — klik untuk buka di tab baru"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse-slow" />
                        SoundCloud
                      </a>
                    )}
                  </p>
                  <p className="truncate font-medium text-body">
                    {currentTrack.title}{" "}
                    <span className="text-white/70">— {currentTrack.artist}</span>
                  </p>
                </div>
              </div>

              <div className="hidden sm:flex items-center justify-center gap-1">
                <PlayerButton onClick={prev} ariaLabel="Track sebelumnya">
                  <SkipBack className="h-4 w-4" />
                </PlayerButton>
                <PlayerButton onClick={togglePlay} primary ariaLabel={isPlaying ? "Jeda" : "Putar"}>
                  {isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current" />}
                </PlayerButton>
                <PlayerButton onClick={next} ariaLabel="Track berikutnya">
                  <SkipForward className="h-4 w-4" />
                </PlayerButton>
              </div>

              <div className="flex items-center gap-1">
                <span className="hidden sm:inline-block text-label uppercase tracking-[0.18em] text-white/75 tabular-nums">
                  {formatDuration(progress)} / {formatDuration(currentTrack.duration)}
                </span>
                <PlayerButton ariaLabel="Volume" className="hidden md:inline-flex">
                  <Volume2 className="h-4 w-4" />
                </PlayerButton>
                <PlayerButton ariaLabel="Antrean" className="hidden md:inline-flex">
                  <ListMusic className="h-4 w-4" />
                </PlayerButton>
                <PlayerButton onClick={stop} ariaLabel="Tutup pemutar" className="hover:bg-brand hover:text-white">
                  <X className="h-4 w-4" />
                </PlayerButton>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Jeda" : "Putar"}
                  className="sm:hidden inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white cursor-pointer"
                >
                  {isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current" />}
                </button>
              </div>
            </div>

            <div className="px-3 sm:px-5 pb-3">
              <input
                type="range"
                min={0}
                max={currentTrack.duration}
                step={1}
                value={progress}
                onChange={(e) => seek(parseFloat(e.target.value))}
                aria-label="Posisi pemutar"
                className="w-full accent-brand cursor-pointer"
              />
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            aria-label="Volume"
            className="sr-only"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function PlayerButton({
  children,
  onClick,
  ariaLabel,
  primary,
  className,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  ariaLabel: string;
  primary?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={cn(
        "inline-flex items-center justify-center rounded-full transition-colors duration-200 cursor-pointer",
        primary
          ? "h-10 w-10 bg-white text-ink hover:bg-brand hover:text-white"
          : "h-9 w-9 text-paper-100/75 hover:text-white hover:bg-line-dark",
        className
      )}
    >
      {children}
    </button>
  );
}
