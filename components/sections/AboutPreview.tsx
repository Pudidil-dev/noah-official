import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ParallaxImage } from "@/components/animation/ParallaxImage";
import { Reveal, RevealItem } from "@/components/animation/Reveal";
import { Button } from "@/components/ui/Button";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1600&q=80&auto=format&fit=crop";

export function AboutPreview() {
  return (
    <section className="bg-paper-200/60 py-section">
      <div className="container-wide grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <Reveal className="lg:col-span-5 space-y-6 order-2 lg:order-1">
          <RevealItem className="label-eyebrow flex items-center gap-3">
            <span className="editorial-rule" aria-hidden="true" /> Cerita Band
          </RevealItem>
          <RevealItem>
            <h2 className="font-display text-h2 sm:text-h1 leading-[1.05] tracking-tight text-balance">
              Dari Topi, Peterpan, hingga NOAH — sebuah re-inkarnasi artistik.
            </h2>
          </RevealItem>
          <RevealItem className="text-body-lg text-muted leading-relaxed text-pretty">
            <p>
              Berawal dari panggung kecil sekolah di Bandung, perjalanan NOAH adalah
              narasi tentang ketekunan, evolusi, dan dedikasi tanpa henti pada karya
              seni. Dengan penjualan lebih dari 9 juta keping album, transisi dari
              Peterpan menjadi NOAH bukan sekadar pergantian nama — melainkan reinkarnasi
              sebuah suara yang tetap otentik dan menyentuh jiwa.
            </p>
          </RevealItem>
          <RevealItem>
            <Button asChild variant="primary">
              <Link href="/cerita-band">
                Selami Cerita Lengkap
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </RevealItem>
        </Reveal>
        <div className="lg:col-span-7 order-1 lg:order-2">
          <ParallaxImage
            src={ABOUT_IMAGE}
            alt="Potret hitam-putih sinematik para personil NOAH di studio"
            containerClassName="aspect-[4/5] sm:aspect-[16/12] rounded-md border-l-[3px] border-brand"
            intensity={0.18}
          />
        </div>
      </div>
    </section>
  );
}
