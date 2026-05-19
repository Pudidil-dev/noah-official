import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "./PageHeader";

export type LegalSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  lastUpdated?: string;
  sections: LegalSection[];
};

/** Two-column legal/policy layout with sticky table of contents. */
export function LegalLayout({ eyebrow, title, description, lastUpdated, sections }: Props) {
  return (
    <>
      <PageHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        crumbs={[{ label: "Beranda", href: "/" }, { label: title }]}
      />

      <section className="container-wide py-section grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <aside className="lg:col-span-4 lg:sticky lg:top-32 space-y-6">
          {lastUpdated && (
            <p className="text-label uppercase tracking-[0.18em] text-muted-fg">
              Terakhir diperbarui · {lastUpdated}
            </p>
          )}
          <nav aria-label="Daftar isi" className="border-t border-line pt-5">
            <p className="label-eyebrow mb-4">Daftar Isi</p>
            <ol className="space-y-2.5 text-body-sm">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="flex items-baseline gap-3 text-ink/75 hover:text-brand transition-colors group"
                  >
                    <span className="text-muted-fg tabular-nums w-6">
                      {(i + 1).toString().padStart(2, "0")}
                    </span>
                    <span className="animated-underline">{s.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-label uppercase tracking-[0.18em] text-muted hover:text-brand transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Beranda
          </Link>
        </aside>

        <article className="lg:col-span-8 max-w-prose space-y-12">
          {sections.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              className="space-y-4 border-t border-line pt-8 first:border-t-0 first:pt-0 scroll-mt-32"
            >
              <p className="label-eyebrow text-muted-fg">
                Bagian {(i + 1).toString().padStart(2, "0")}
              </p>
              <h2 className="font-display text-h2 leading-tight tracking-tight text-balance">
                {s.title}
              </h2>
              {s.paragraphs?.map((p, idx) => (
                <p key={idx} className="text-body-lg text-ink/85 leading-relaxed text-pretty">
                  {p}
                </p>
              ))}
              {s.bullets && (
                <ul className="space-y-2 text-body-lg text-ink/85 leading-relaxed">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span className="text-brand mt-2 inline-block h-1 w-3 bg-brand shrink-0" />
                      <span className="flex-1">{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>
      </section>
    </>
  );
}
