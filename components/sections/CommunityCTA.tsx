import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal, RevealItem } from "@/components/animation/Reveal";
import { Button } from "@/components/ui/Button";

const COLLAGE = [
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1518894781321-630e638d0742?w=900&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=900&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=900&q=80&auto=format&fit=crop",
];

export function CommunityCTA() {
  return (
    <section className="relative bg-ink-900 text-paper-100 overflow-hidden">
      <div className="absolute inset-0 bg-spotlight opacity-50" aria-hidden="true" />
      <div className="absolute inset-0 grain" aria-hidden="true" />
      <div className="container-wide relative py-section grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <Reveal className="lg:col-span-6 space-y-7">
          <RevealItem className="label-eyebrow flex items-center gap-3 text-paper-100/70">
            <span className="block h-px w-12 bg-paper-100/70" /> Sahabat NOAH
          </RevealItem>
          <RevealItem>
            <h2 className="font-display text-h2 sm:text-h1 leading-[1.05] tracking-tight text-balance">
              Lebih dari sekadar penggemar — kita adalah satu harmoni.
            </h2>
          </RevealItem>
          <RevealItem className="max-w-prose text-body-lg text-paper-100/70 text-pretty">
            <p>
              50.000 lebih anggota di 32 chapter regional. Bergabung dengan komunitas
              resmi penggemar NOAH dan dapatkan akses eksklusif konten band kesayanganmu.
            </p>
          </RevealItem>
          <RevealItem className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/sahabat-noah">
                Daftar Sekarang <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="ghost" className="text-paper-100 hover:text-paper-100 hover:bg-paper-100/10">
              <Link href="/sahabat-noah#chapters">Lihat Chapter</Link>
            </Button>
          </RevealItem>
        </Reveal>
        <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-5">
          {COLLAGE.map((src, i) => (
            <div
              key={src}
              className={
                "relative aspect-square overflow-hidden rounded-md " +
                (i % 2 === 1 ? "translate-y-8 sm:translate-y-12" : "")
              }
            >
              <Image
                src={src}
                alt="Foto komunitas Sahabat NOAH"
                fill
                sizes="(min-width:1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-ink-900/15" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
