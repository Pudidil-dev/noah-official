"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Search as SearchIcon, X } from "lucide-react";
import { albums } from "@/data/albums";
import { news } from "@/data/news";
import { products, limitedEditions } from "@/data/products";
import { members } from "@/data/members";
import { archiveEvents } from "@/data/events";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { formatRupiah, cn } from "@/lib/utils";

type ResultType = "album" | "news" | "product" | "member" | "event";
type Result = {
  id: string;
  type: ResultType;
  title: string;
  description: string;
  href: string;
  image?: string;
  meta?: string;
  searchText: string;
};

const TYPE_FILTERS = [
  { id: "all", label: "Semua" },
  { id: "album", label: "Album" },
  { id: "news", label: "Berita" },
  { id: "product", label: "Produk" },
  { id: "member", label: "Anggota" },
  { id: "event", label: "Event" },
];

const TYPE_LABEL: Record<ResultType, string> = {
  album: "Album",
  news: "Berita",
  product: "Produk",
  member: "Anggota",
  event: "Event",
};

function buildIndex(): Result[] {
  const index: Result[] = [];

  for (const a of albums) {
    index.push({
      id: `album-${a.id}`,
      type: "album",
      title: a.title,
      description: a.description,
      href: `/diskografi/${a.slug}`,
      image: a.cover,
      meta: `${a.type} · ${a.year}`,
      searchText: `${a.title} ${a.description} ${a.type} ${a.year} ${a.tracks.map((t) => t.title).join(" ")}`,
    });
  }
  for (const n of news) {
    index.push({
      id: `news-${n.id}`,
      type: "news",
      title: n.title,
      description: n.excerpt,
      href: `/berita-media/${n.slug}`,
      image: n.cover,
      meta: `${n.category} · ${n.readTime ?? ""}`,
      searchText: `${n.title} ${n.excerpt} ${n.category} ${n.body?.join(" ") ?? ""}`,
    });
  }
  for (const p of [...products, ...limitedEditions]) {
    index.push({
      id: `product-${p.id}`,
      type: "product",
      title: p.name,
      description: p.description,
      href: `/toko/${p.slug}`,
      image: p.image,
      meta: formatRupiah(p.price),
      searchText: `${p.name} ${p.description} ${p.category}`,
    });
  }
  for (const m of members) {
    index.push({
      id: `member-${m.id}`,
      type: "member",
      title: m.name,
      description: m.bio,
      href: `/cerita-band/${m.slug}`,
      image: m.image,
      meta: m.role,
      searchText: `${m.name} ${m.fullName ?? ""} ${m.role} ${m.bio} ${m.signatureSongs.join(" ")}`,
    });
  }
  for (const e of archiveEvents) {
    index.push({
      id: `event-${e.id}`,
      type: "event",
      title: e.title,
      description: e.story?.[0] ?? e.cities.join(", "),
      href: `/tur-event/${e.slug}`,
      image: e.cover,
      meta: `${e.flag} · ${e.year}`,
      searchText: `${e.title} ${e.cities.join(" ")} ${e.story?.join(" ") ?? ""} ${e.year}`,
    });
  }
  return index;
}

const QUICK_SEARCHES = ["Separuh Aku", "Bintang di Surga", "Ariel", "Hoodie", "World Tour"];

export function SearchClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const initialQ = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQ);
  const [type, setType] = useState<string>("all");

  const index = useMemo(() => buildIndex(), []);

  // Sync URL ?q=
  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    if (query) params.set("q", query);
    else params.delete("q");
    const next = params.toString();
    router.replace(`${pathname}${next ? "?" + next : ""}`, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const trimmed = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!trimmed) return [] as Result[];
    const tokens = trimmed.split(/\s+/);
    return index
      .filter((r) => {
        if (type !== "all" && r.type !== type) return false;
        const hay = r.searchText.toLowerCase();
        return tokens.every((t) => hay.includes(t));
      })
      .slice(0, 60);
  }, [trimmed, type, index]);

  const counts = useMemo(() => {
    const map = new Map<ResultType, number>();
    if (!trimmed) return map;
    const tokens = trimmed.split(/\s+/);
    for (const r of index) {
      const hay = r.searchText.toLowerCase();
      if (tokens.every((t) => hay.includes(t))) {
        map.set(r.type, (map.get(r.type) ?? 0) + 1);
      }
    }
    return map;
  }, [trimmed, index]);

  return (
    <section className="container-wide pt-12 lg:pt-16 pb-section">
      <div className="space-y-8">
        {/* Search bar */}
        <div className="relative max-w-2xl">
          <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-fg pointer-events-none" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari album, berita, produk, anggota, event…"
            className="w-full h-16 pl-14 pr-12 rounded-md border border-line bg-paper-50 text-body-lg text-ink placeholder:text-muted-fg focus:outline-none focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/15 transition-colors"
            aria-label="Kotak pencarian"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Hapus pencarian"
              className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full text-muted hover:text-brand hover:bg-paper-200 cursor-pointer transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Quick searches when empty */}
        {!trimmed && (
          <div className="space-y-4">
            <p className="label-eyebrow">Coba cari</p>
            <div className="flex flex-wrap gap-2">
              {QUICK_SEARCHES.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setQuery(q)}
                  className="inline-flex h-9 items-center rounded-full border border-line bg-white px-4 text-label uppercase tracking-[0.18em] text-ink hover:border-brand hover:text-brand cursor-pointer transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Type filters */}
        {trimmed && (
          <div className="flex flex-wrap items-center gap-4">
            <FilterTabs
              tabs={TYPE_FILTERS.map((f) => ({
                ...f,
                label: f.id === "all"
                  ? `Semua (${results.length})`
                  : `${f.label} (${counts.get(f.id as ResultType) ?? 0})`,
              }))}
              value={type}
              onChange={setType}
            />
          </div>
        )}
      </div>

      {/* Results */}
      <div className="mt-10">
        {!trimmed ? (
          <EmptyState
            icon={<SearchIcon className="h-6 w-6" />}
            title="Mulai mengetik untuk mencari."
            description="Hasil muncul saat kamu mengetik. Cari berdasarkan judul lagu, nama anggota, kota tur, atau kategori produk."
            className="max-w-2xl"
          />
        ) : results.length === 0 ? (
          <EmptyState
            icon={<SearchIcon className="h-6 w-6" />}
            title="Tidak ada hasil yang cocok."
            description={`Pencarian "${query}" tidak menemukan apa pun. Coba kata kunci yang lebih singkat atau filter berbeda.`}
            action={
              <Button variant="secondary" onClick={() => setQuery("")}>
                Reset Pencarian
              </Button>
            }
            className="max-w-2xl"
          />
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {results.map((r, i) => (
              <ResultCard key={r.id} result={r} index={i} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

function ResultCard({ result, index }: { result: Result; index: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.03, 0.3), ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={result.href}
        className="group flex gap-4 p-4 sm:p-5 rounded-md border border-line bg-white hover:border-brand hover:shadow-card-hover transition-[border,box-shadow] cursor-pointer h-full"
      >
        {result.image && (
          <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded bg-paper-200">
            <Image
              src={result.image}
              alt={result.title}
              fill
              sizes="96px"
              className={cn(
                "object-cover transition-transform duration-700 group-hover:scale-[1.05]",
                result.type === "member" && "grayscale group-hover:grayscale-0"
              )}
            />
          </div>
        )}
        <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
          <div className="space-y-1">
            <p className="text-label uppercase tracking-[0.18em] text-brand">
              {TYPE_LABEL[result.type]}
            </p>
            <h3 className="font-display text-h4 leading-tight tracking-tight text-balance group-hover:text-brand transition-colors">
              {result.title}
            </h3>
            <p className="text-body-sm text-muted line-clamp-2 text-pretty">{result.description}</p>
          </div>
          <div className="flex items-center justify-between gap-3">
            {result.meta && (
              <span className="text-label uppercase tracking-[0.18em] text-muted-fg">
                {result.meta}
              </span>
            )}
            <ArrowUpRight className="h-4 w-4 text-ink/30 group-hover:text-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
