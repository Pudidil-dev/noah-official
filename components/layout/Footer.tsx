import Link from "next/link";
import { Instagram, Youtube, Music2, Twitter } from "lucide-react";
import { FOOTER_NAV, SOCIAL_LINKS } from "@/data/navigation";

const ICON_MAP = {
  instagram: Instagram,
  youtube: Youtube,
  spotify: Music2,
  tiktok: Twitter,
} as const;

export function Footer() {
  return (
    <footer className="relative bg-ink-900 text-paper-100 overflow-hidden">
      <div className="absolute inset-0 bg-grid-faint opacity-[0.04]" aria-hidden="true" />
      <div className="container-wide relative py-section">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5 space-y-6">
            <Link href="/" className="inline-block">
              <span className="font-display text-3xl font-extrabold tracking-tight text-white">NOAH</span>
            </Link>
            <p className="max-w-md text-body text-paper-100/60 leading-relaxed">
              Representasi musik pop-rock terbaik Indonesia. Menjangkau hati lewat melodi
              dan lirik yang melampaui waktu.
            </p>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((s) => {
                const Icon = ICON_MAP[s.icon as keyof typeof ICON_MAP] ?? Music2;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-dark text-paper-100/70 hover:text-white hover:border-brand hover:bg-brand transition-colors duration-200 cursor-pointer"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
          <FooterColumn title="Navigasi" items={FOOTER_NAV.navigasi} className="md:col-span-2" />
          <FooterColumn title="Musik" items={FOOTER_NAV.musik} className="md:col-span-2" external />
          <FooterColumn title="Legal" items={FOOTER_NAV.legal} className="md:col-span-3" />
        </div>

        <div className="mt-16 pt-8 border-t border-line-dark flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-body-sm text-paper-100/45">
            © {new Date().getFullYear()} NOAH Band. All Rights Reserved.
          </p>
          <p className="text-label uppercase tracking-[0.2em] text-paper-100/45">
            Dibangun dengan dedikasi · Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  items,
  className,
  external,
}: {
  title: string;
  items: { label: string; href: string }[];
  className?: string;
  external?: boolean;
}) {
  return (
    <div className={"space-y-5 " + (className ?? "")}>
      <h4 className="text-label uppercase tracking-[0.2em] text-white/90">{title}</h4>
      <ul className="space-y-3">
        {items.map((it) => (
          <li key={it.href}>
            <Link
              href={it.href}
              {...(external && it.href.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="text-body-sm text-paper-100/55 hover:text-brand transition-colors duration-200 cursor-pointer animated-underline"
            >
              {it.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
