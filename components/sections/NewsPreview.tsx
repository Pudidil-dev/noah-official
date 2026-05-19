import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { NewsCard } from "@/components/cards/NewsCard";
import { Button } from "@/components/ui/Button";
import { news } from "@/data/news";

export function NewsPreview() {
  const [featured, ...rest] = news;
  const items = rest.slice(0, 3);
  return (
    <section className="container-wide py-section">
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-12 lg:mb-16">
        <SectionHeader
          eyebrow="Berita & Media"
          title="Sorotan Terbaru"
          description="Pengumuman, kolaborasi, dan kisah di balik panggung. Pilihan editorial dari redaksi NOAH."
          className="max-w-xl"
        />
        <Button asChild variant="secondary">
          <Link href="/berita-media">
            Semua Berita <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="space-y-12 lg:space-y-16">
        <NewsCard article={featured} variant="featured" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {items.map((a, i) => (
            <NewsCard key={a.id} article={a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
