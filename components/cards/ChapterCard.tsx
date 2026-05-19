"use client";

import { motion } from "framer-motion";
import { ArrowRight, Users } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { Chapter } from "@/data/community";

type Props = { chapter: Chapter; index?: number };

export function ChapterCard({ chapter, index = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
    >
      <Card className="group relative p-6 cursor-pointer hover:border-brand transition-colors">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-label uppercase tracking-[0.2em] text-muted-fg">Chapter</p>
            <h3 className="font-display text-h3 leading-none tracking-tight mt-2">
              {chapter.city}
            </h3>
          </div>
          <ArrowRight className="h-5 w-5 text-ink/30 transition-all duration-300 group-hover:text-brand group-hover:translate-x-0.5" />
        </div>
        <dl className="mt-5 grid grid-cols-2 gap-3 text-body-sm">
          <div className="flex items-center gap-2">
            <Users className="h-3.5 w-3.5 text-muted-fg" />
            <dt className="sr-only">Anggota</dt>
            <dd className="text-ink">
              <span className="font-semibold tabular-nums">{chapter.members.toLocaleString("id-ID")}</span>{" "}
              <span className="text-muted">anggota</span>
            </dd>
          </div>
          <div className="flex items-center gap-2 col-span-2">
            <dt className="text-muted-fg uppercase tracking-[0.18em] text-[10px]">Ketua</dt>
            <dd className="text-ink/80">{chapter.leader}</dd>
          </div>
        </dl>
      </Card>
    </motion.div>
  );
}
