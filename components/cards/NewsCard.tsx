"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { formatDateID } from "@/lib/utils";
import type { News } from "@/data/news";

type Props = { article: News; index?: number; variant?: "default" | "featured" };

export function NewsCard({ article, index = 0, variant = "default" }: Props) {
  const isFeatured = variant === "featured";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
      className={
        isFeatured
          ? "group relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
          : "group relative flex flex-col gap-4"
      }
    >
      <Link href={`/berita-media/${article.slug}`} className="contents">
        <div
          className={
            isFeatured
              ? "relative lg:col-span-7 aspect-[16/10] overflow-hidden rounded-md bg-ink-900"
              : "relative aspect-[4/3] overflow-hidden rounded-md bg-ink-900"
          }
        >
          <Image
            src={article.cover}
            alt={article.title}
            fill
            sizes={isFeatured ? "(min-width:1024px) 60vw, 100vw" : "(min-width:1024px) 33vw, 100vw"}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute top-3 left-3">
            <Badge variant="brand">{article.category}</Badge>
          </div>
        </div>
        <div className={isFeatured ? "lg:col-span-5 space-y-5" : "space-y-3"}>
          <div className="flex items-center gap-3 text-label uppercase tracking-[0.18em] text-muted-fg">
            <Calendar className="h-3.5 w-3.5" />
            <time dateTime={article.date}>{formatDateID(article.date)}</time>
            {article.readTime && <span>· {article.readTime}</span>}
          </div>
          <h3
            className={
              isFeatured
                ? "font-display text-h2 sm:text-h1 leading-[1.05] tracking-tight text-balance group-hover:text-brand transition-colors"
                : "font-display text-h4 sm:text-h3 leading-tight tracking-tight text-balance group-hover:text-brand transition-colors"
            }
          >
            {article.title}
          </h3>
          <p className={isFeatured ? "text-body-lg text-muted text-pretty" : "text-body-sm text-muted text-pretty"}>
            {article.excerpt}
          </p>
          <span className="inline-flex items-center gap-2 text-label uppercase tracking-[0.18em] text-ink group-hover:text-brand transition-colors">
            Baca Selengkapnya
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
