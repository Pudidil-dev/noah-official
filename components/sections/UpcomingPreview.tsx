import Link from "next/link";
import { ArrowRight, Megaphone } from "lucide-react";
import { Reveal, RevealItem } from "@/components/animation/Reveal";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { hiatusInfo } from "@/data/events";

/** Compact hiatus + upcoming preview block for homepage. */
export function UpcomingPreview() {
  return (
    <section className="container-wide py-section">
      <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
        <RevealItem className="lg:col-span-5 space-y-5">
          <span className="label-eyebrow flex items-center gap-3">
            <span className="editorial-rule" aria-hidden="true" /> Tur & Event
          </span>
          <h2 className="font-display text-h2 sm:text-h1 leading-[1.05] tracking-tight text-balance">
            Saat ini, panggung sedang istirahat — sejenak.
          </h2>
          <p className="max-w-prose text-body-lg text-muted text-pretty">
            {hiatusInfo.message}
          </p>
          <Button asChild variant="secondary">
            <Link href="/tur-event">
              Detail Tur & Event <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </RevealItem>

        <RevealItem className="lg:col-span-7">
          <div className="relative">
            <div className="flex items-center gap-3 mb-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 text-brand px-3 py-1.5 text-label uppercase tracking-[0.18em]">
                <Megaphone className="h-3.5 w-3.5" /> Hiatus Sejak {hiatusInfo.since}
              </span>
            </div>
            <EmptyState
              icon={<Megaphone className="h-6 w-6" />}
              title="Belum ada konser yang dijadwalkan."
              description="Daftar untuk jadi yang pertama tahu tentang comeback show NOAH."
              action={
                <Button asChild>
                  <Link href="/tur-event#newsletter">Beritahu Saya</Link>
                </Button>
              }
            />
          </div>
        </RevealItem>
      </Reveal>
    </section>
  );
}
