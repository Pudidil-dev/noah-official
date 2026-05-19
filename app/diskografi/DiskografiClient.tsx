"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Play, ChevronDown } from "lucide-react";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { AlbumCard } from "@/components/cards/AlbumCard";
import { albums, albumFilters, singles } from "@/data/albums";
import { useAudioStore } from "@/store/audio-store";

export function DiskografiClient() {
  const [era, setEra] = useState<string>("all");
  const [type, setType] = useState<string>("all");
  const [sort, setSort] = useState<string>("newest");

  const filtered = useMemo(() => {
    let list = albums.slice();
    if (era !== "all") list = list.filter((a) => a.era === era);
    if (type !== "all") list = list.filter((a) => a.type === type);
    list.sort((a, b) => {
      if (sort === "newest") return b.year - a.year;
      if (sort === "oldest") return a.year - b.year;
      return a.title.localeCompare(b.title);
    });
    return list;
  }, [era, type, sort]);

  const play = useAudioStore((s) => s.play);

  return (
    <>
      {/* Filters */}
      <section className="container-wide pt-12 lg:pt-16 pb-10 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <div className="lg:col-span-8 space-y-5">
            <FilterRow label="Era" value={era} onChange={setEra} options={albumFilters.era} />
            <FilterRow label="Tipe" value={type} onChange={setType} options={albumFilters.type} />
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <SortDropdown value={sort} onChange={setSort} />
          </div>
        </div>
      </section>

      {/* Album grid */}
      <section className="container-wide pb-section">
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-10"
        >
          {filtered.map((a, i) => (
            <AlbumCard key={a.id} album={a} index={i} />
          ))}
        </motion.div>
      </section>

      {/* Singles table */}
      <section className="bg-paper-200/60 py-section border-t border-line">
        <div className="container-wide space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <p className="label-eyebrow flex items-center gap-3">
                <span className="editorial-rule" /> Singles & Video Musik
              </p>
              <h2 className="font-display text-h2 sm:text-h1 leading-[1.05] tracking-tight">
                Singles Pilihan
              </h2>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-label uppercase tracking-[0.18em] text-muted-fg border-b border-line">
                  <th className="py-4 pr-4 font-medium w-12"></th>
                  <th className="py-4 pr-4 font-medium">Judul</th>
                  <th className="py-4 pr-4 font-medium hidden sm:table-cell">Tahun</th>
                  <th className="py-4 pr-4 font-medium hidden md:table-cell">Album</th>
                  <th className="py-4 font-medium text-right">Streaming</th>
                </tr>
              </thead>
              <tbody>
                {singles.map((s) => {
                  const isLive = !!s.soundcloudUrl;
                  return (
                    <tr
                      key={s.id}
                      className="border-b border-line group hover:bg-white/60 transition-colors"
                    >
                      <td className="py-4 pr-4">
                        <button
                          type="button"
                          onClick={() => {
                            const queue = singles.map((x) => ({
                              id: x.id,
                              title: x.title,
                              album: x.album,
                              artist: "NOAH",
                              duration: x.duration ?? 245,
                              soundcloudUrl: x.soundcloudUrl,
                            }));
                            const track = queue.find((q) => q.id === s.id) ?? queue[0];
                            play(track, queue);
                          }}
                          aria-label={`Putar ${s.title}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-paper-200 text-ink hover:bg-brand hover:text-white transition-colors cursor-pointer"
                        >
                          <Play className="h-3.5 w-3.5 fill-current" />
                        </button>
                      </td>
                      <td className="py-4 pr-4 font-medium text-body group-hover:text-brand transition-colors">
                        <span className="inline-flex items-center gap-2">
                          {s.title}
                          {isLive && (
                            <span
                              title="Audio asli tersedia via SoundCloud"
                              className="inline-flex items-center gap-1 rounded-full bg-brand/10 text-brand px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em]"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse-slow" />
                              Live
                            </span>
                          )}
                        </span>
                      </td>
                      <td className="py-4 pr-4 text-muted hidden sm:table-cell tabular-nums">{s.year}</td>
                      <td className="py-4 pr-4 text-muted hidden md:table-cell">{s.album}</td>
                      <td className="py-4 text-right">
                        <div className="inline-flex gap-1.5">
                          {s.soundcloudUrl ? (
                            <a
                              href={s.soundcloudUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-7 items-center rounded-full border border-brand/40 bg-brand/5 px-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand hover:border-brand hover:bg-brand hover:text-white cursor-pointer transition-colors"
                              aria-label={`Buka ${s.title} di SoundCloud`}
                            >
                              SoundCloud
                            </a>
                          ) : (
                            <StreamBadge label="Spotify" />
                          )}
                          <StreamBadge label="Apple" />
                          <StreamBadge label="YouTube" />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}

function FilterRow({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly { id: string; label: string }[];
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
      <span className="label-eyebrow shrink-0">{label}:</span>
      <FilterTabs tabs={options} value={value} onChange={onChange} />
    </div>
  );
}

function SortDropdown({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const opts = [
    { id: "newest", label: "Terbaru Dulu" },
    { id: "oldest", label: "Terlama Dulu" },
    { id: "az", label: "A-Z" },
  ];
  return (
    <div className="relative inline-block">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Urutkan"
        className="appearance-none h-10 rounded-full border border-line bg-white pl-4 pr-9 text-label uppercase tracking-[0.18em] text-ink hover:border-brand cursor-pointer transition-colors"
      >
        {opts.map((o) => (
          <option key={o.id} value={o.id}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ink/60" />
    </div>
  );
}

function StreamBadge({ label }: { label: string }) {
  return (
    <a
      href="#"
      className="inline-flex h-7 items-center rounded-full border border-line bg-white px-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/70 hover:border-brand hover:text-brand cursor-pointer transition-colors"
    >
      {label}
    </a>
  );
}
