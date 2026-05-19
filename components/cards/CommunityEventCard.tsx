"use client";

import { motion } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CardAccent } from "@/components/ui/Card";
import { formatDateID } from "@/lib/utils";
import type { CommunityEvent } from "@/data/community";

type Props = { event: CommunityEvent; index?: number };

export function CommunityEventCard({ event, index = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
    >
      <CardAccent className="p-6 sm:p-7 flex flex-col gap-4 h-full">
        <div className="flex items-center gap-3 text-label uppercase tracking-[0.18em] text-brand">
          <CalendarDays className="h-4 w-4" />
          <time dateTime={event.date}>{formatDateID(event.date)}</time>
        </div>
        <h3 className="font-display text-h3 leading-tight tracking-tight">{event.title}</h3>
        <div className="flex items-center gap-2 text-body-sm text-muted">
          <MapPin className="h-3.5 w-3.5" /> {event.city}
        </div>
        <p className="text-body text-ink/80 leading-relaxed flex-1">{event.description}</p>
        <Button variant="outline" size="sm" className="self-start">
          Daftar Event
        </Button>
      </CardAccent>
    </motion.div>
  );
}
