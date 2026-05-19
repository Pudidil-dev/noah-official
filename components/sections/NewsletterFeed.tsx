import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal, RevealItem } from "@/components/animation/Reveal";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

const FEED = [
  "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=900&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=900&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=900&q=80&auto=format&fit=crop",
];

export function NewsletterFeed() {
  return (
    <section className="bg-ink-900 text-paper-100 border-t border-line-dark">
      <div className="container-wide py-section grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <Reveal className="lg:col-span-6 space-y-7">
          <RevealItem className="label-eyebrow text-paper-100/70 flex items-center gap-3">
            <span className="block h-px w-12 bg-paper-100/70" /> Newsletter
          </RevealItem>
          <RevealItem>
            <h2 className="font-display text-h2 sm:text-h1 leading-[1.05] tracking-tight text-balance">
              Jangan terlewat satu nada pun.
            </h2>
          </RevealItem>
          <RevealItem className="max-w-prose text-body-lg text-paper-100/65 text-pretty">
            <p>
              Berlangganan untuk mendapatkan rilisan baru, info konser, dan kejutan
              eksklusif Sahabat NOAH langsung di inbox kamu.
            </p>
          </RevealItem>
          <RevealItem>
            <NewsletterForm variant="dark" />
          </RevealItem>
          <RevealItem className="flex items-center gap-2 text-label uppercase tracking-[0.18em] text-paper-100/55">
            <Link href="/sahabat-noah" className="hover:text-paper-100 transition-colors inline-flex items-center gap-1">
              Atau bergabung dengan komunitas <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </RevealItem>
        </Reveal>
        <Reveal className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4">
          {FEED.map((src, i) => (
            <RevealItem
              key={src}
              className={"relative aspect-square overflow-hidden rounded-md group"}
            >
              <Image
                src={src}
                alt={`Instagram feed ${i + 1}`}
                fill
                sizes="(min-width:1024px) 25vw, 50vw"
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
