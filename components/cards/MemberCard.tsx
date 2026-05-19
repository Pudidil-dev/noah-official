"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Member } from "@/data/members";

type Props = { member: Member; index?: number };

export function MemberCard({ member, index = 0 }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.06 }}
      className="group relative"
    >
      <Link
        href={`/cerita-band/${member.slug}`}
        aria-label={`Lihat detail ${member.name}`}
        className="block"
      >
        <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-ink-900">
          <Image
            src={member.image}
            alt={`${member.name} — ${member.role}`}
            fill
            sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 100vw"
            style={{ objectPosition: member.imagePosition ?? "center top" }}
            className="object-cover transition-all duration-700 ease-out grayscale group-hover:grayscale-0 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-paper-100">
            <p className="text-label uppercase tracking-[0.18em] text-paper-100/70 mb-1">
              {member.role}
            </p>
            <h3 className="font-display text-h3 sm:text-h2 leading-none tracking-tight">
              {member.name}
            </h3>
          </div>
          <div className="absolute inset-0 ring-0 ring-brand/0 transition-all duration-500 group-hover:ring-2 group-hover:ring-brand/40 group-hover:shadow-glow rounded-md" />
        </div>
        <p className="mt-4 text-body-sm text-muted leading-relaxed">{member.bio}</p>
      </Link>
    </motion.article>
  );
}
