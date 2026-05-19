"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import type { FanArtwork } from "@/data/community";

type Props = { item: FanArtwork; index?: number };

export function FanArtworkCard({ item, index = 0 }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.04 }}
      className="group relative aspect-[4/5] overflow-hidden rounded-md bg-ink-900 cursor-pointer"
    >
      <Image
        src={item.thumb}
        alt={`${item.type} oleh ${item.author}`}
        fill
        sizes="(min-width:1024px) 20vw, (min-width:640px) 33vw, 50vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/15 to-transparent transition-opacity duration-500" />
      <div className="absolute top-3 left-3 inline-flex items-center rounded-full bg-paper-50/95 backdrop-blur px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">
        {item.type}
      </div>
      <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-ink-900/70 backdrop-blur px-3 py-1 text-[11px] text-paper-100">
        <Heart className="h-3 w-3 fill-current" /> {item.likes >= 1000 ? `${(item.likes / 1000).toFixed(1)}k` : item.likes}
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5 text-paper-100">
        <p className="font-medium text-body">{item.author}</p>
      </div>
    </motion.article>
  );
}
