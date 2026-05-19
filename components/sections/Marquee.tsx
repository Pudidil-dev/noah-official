import { SITE_CONFIG } from "@/lib/seo";

const ITEMS = [
  "9 Juta+ Albums Sold",
  "3× AMI Awards",
  "World Tour 2015",
  "2× MTV Asia",
  "50K+ Sahabat NOAH",
  "Asia Song Festival 2007",
  "MURI Records",
  "5 Negara dalam 24 Jam",
];

export function Marquee() {
  return (
    <section
      aria-label="Daftar pencapaian NOAH"
      className="relative bg-ink-900 text-paper-100 border-y border-line-dark overflow-hidden"
    >
      <div className="ticker-mask flex select-none">
        <div className="flex shrink-0 animate-marquee gap-12 py-7 px-6 will-change-transform">
          {[...ITEMS, ...ITEMS, ...ITEMS].map((t, i) => (
            <span
              key={i}
              className="flex items-center gap-12 text-label uppercase tracking-[0.28em]"
            >
              <span>{t}</span>
              <span className="text-brand" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
      <span className="sr-only">{SITE_CONFIG.name}</span>
    </section>
  );
}
