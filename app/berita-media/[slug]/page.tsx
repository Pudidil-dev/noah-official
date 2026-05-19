import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calendar, Clock, Share2 } from "lucide-react";
import { Reveal, RevealItem } from "@/components/animation/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { NewsCard } from "@/components/cards/NewsCard";
import { news } from "@/data/news";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { formatDateID } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = news.find((n) => n.slug === slug);
  if (!article) return buildMetadata({ title: "Artikel tidak ditemukan", noIndex: true });
  return buildMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/berita-media/${article.slug}`,
    image: article.cover,
    type: "article",
  });
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = news.find((n) => n.slug === slug);
  if (!article) notFound();

  const related = news.filter((n) => n.id !== article.id).slice(0, 3);
  const breadcrumb = breadcrumbSchema([
    { name: "Beranda", href: "/" },
    { name: "Berita & Media", href: "/berita-media" },
    { name: article.title, href: `/berita-media/${article.slug}` },
  ]);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    image: [article.cover],
    datePublished: article.date,
    author: { "@type": "Organization", name: "NOAH Official" },
    publisher: {
      "@type": "Organization",
      name: "NOAH Official",
      logo: { "@type": "ImageObject", url: "/og/og-default.jpg" },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      {/* Hero */}
      <section className="relative pt-28 lg:pt-36 pb-12 lg:pb-16 bg-paper">
        <div className="container-noah space-y-8">
          <Reveal staggerChildren={0.05} className="space-y-7">
            <RevealItem>
              <Link
                href="/berita-media"
                className="inline-flex items-center gap-2 text-label uppercase tracking-[0.18em] text-muted hover:text-brand transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Berita & Media
              </Link>
            </RevealItem>
            <RevealItem className="flex flex-wrap items-center gap-3">
              <Badge variant="brand">{article.category}</Badge>
              <span className="inline-flex items-center gap-2 text-label uppercase tracking-[0.18em] text-muted-fg">
                <Calendar className="h-3.5 w-3.5" />
                <time dateTime={article.date}>{formatDateID(article.date)}</time>
              </span>
              {article.readTime && (
                <span className="inline-flex items-center gap-2 text-label uppercase tracking-[0.18em] text-muted-fg">
                  <Clock className="h-3.5 w-3.5" /> {article.readTime}
                </span>
              )}
            </RevealItem>
            <RevealItem>
              <h1 className="font-display text-h1 sm:text-display leading-[0.96] tracking-[-0.03em] max-w-[18ch] text-balance">
                {article.title}
              </h1>
            </RevealItem>
            <RevealItem className="text-body-lg sm:text-lead text-muted max-w-2xl text-pretty">
              <p>{article.excerpt}</p>
            </RevealItem>
            <RevealItem className="flex items-center gap-4 pt-2">
              {article.author && (
                <span className="text-body-sm text-muted">Oleh <span className="text-ink font-medium">{article.author}</span></span>
              )}
              <span className="text-line">·</span>
              <button
                type="button"
                className="inline-flex items-center gap-2 text-label uppercase tracking-[0.18em] text-ink hover:text-brand transition-colors cursor-pointer"
              >
                <Share2 className="h-3.5 w-3.5" /> Bagikan
              </button>
            </RevealItem>
          </Reveal>
        </div>
      </section>

      {/* Cover image */}
      <section className="container-wide pb-12 lg:pb-16">
        <div className="relative aspect-[16/9] overflow-hidden rounded-md bg-ink-900">
          <Image
            src={article.cover}
            alt={article.title}
            fill
            sizes="(min-width:1280px) 1280px, 100vw"
            priority
            className="object-cover"
          />
        </div>
      </section>

      {/* Body */}
      <section className="container-noah pb-section">
        <article className="prose-article max-w-prose mx-auto space-y-7">
          {article.body && article.body.length > 0 ? (
            <>
              {/* Drop cap on first paragraph */}
              <Reveal staggerChildren={0.05} className="space-y-7">
                {article.body.map((paragraph, i) => (
                  <RevealItem key={i}>
                    <p
                      className={
                        i === 0
                          ? "text-body-lg sm:text-lead text-ink/90 leading-[1.7] text-pretty first-letter:font-display first-letter:text-display first-letter:float-left first-letter:mr-3 first-letter:leading-[0.85] first-letter:text-brand"
                          : "text-body-lg text-ink/85 leading-[1.75] text-pretty"
                      }
                    >
                      {paragraph}
                    </p>
                  </RevealItem>
                ))}
              </Reveal>
            </>
          ) : (
            <p className="text-body-lg text-muted text-center py-12">
              Konten lengkap akan tersedia segera.
            </p>
          )}
        </article>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-paper-200/60 py-section border-t border-line">
          <div className="container-wide space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-3">
                <p className="label-eyebrow flex items-center gap-3">
                  <span className="editorial-rule" /> Bacaan Terkait
                </p>
                <h2 className="font-display text-h2 leading-tight tracking-tight">
                  Lanjutkan menjelajah
                </h2>
              </div>
              <Button asChild variant="secondary">
                <Link href="/berita-media">
                  Semua Berita <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              {related.map((a, i) => (
                <NewsCard key={a.id} article={a} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
