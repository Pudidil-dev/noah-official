import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AlbumCard } from "@/components/cards/AlbumCard";
import { Button } from "@/components/ui/Button";
import { albums } from "@/data/albums";

export function MusicShelf() {
  const featured = albums.slice(0, 4);
  return (
    <section className="container-wide py-section">
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-12 lg:mb-16">
        <SectionHeader
          eyebrow="Diskografi"
          title="Mahakarya Pilihan"
          description="Pilihan rilisan studio yang menandai era penting NOAH dan Peterpan."
          className="max-w-xl"
        />
        <Button asChild variant="secondary">
          <Link href="/diskografi">
            Lihat Semua Album <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
        {featured.map((a, i) => (
          <AlbumCard key={a.id} album={a} index={i} />
        ))}
      </div>
    </section>
  );
}
