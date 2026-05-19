"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { CardAccent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatDateID } from "@/lib/utils";
import type { Event, ArchiveEvent } from "@/data/events";

type Props =
  | { event: Event; archive?: false; index?: number }
  | { event: ArchiveEvent; archive: true; index?: number };

export function EventCard(props: Props) {
  const { index = 0 } = props;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
    >
      <CardAccent className="group p-6 sm:p-7 transition-shadow duration-300">
        {!props.archive ? (
          <UpcomingBody event={props.event} />
        ) : (
          <ArchiveBody event={props.event} />
        )}
      </CardAccent>
    </motion.div>
  );
}

function UpcomingBody({ event }: { event: Event }) {
  return (
    <div className="flex flex-col sm:flex-row gap-5 sm:items-center sm:justify-between">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3 text-label uppercase tracking-[0.18em] text-muted-fg">
          <span className="inline-flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5" />
            <time dateTime={event.date}>{formatDateID(event.date)}</time>
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5" />
            {event.city}
          </span>
        </div>
        <h3 className="font-display text-h4 sm:text-h3 leading-tight tracking-tight">{event.title}</h3>
        <p className="text-body-sm text-muted">{event.venue}</p>
      </div>
      <div className="flex items-center gap-3">
        {event.status === "upcoming" && <Badge variant="brand">Upcoming</Badge>}
        <a
          href="#"
          className="inline-flex items-center gap-2 text-label uppercase tracking-[0.18em] text-ink group-hover:text-brand transition-colors"
        >
          Detail
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </div>
  );
}

function ArchiveBody({ event }: { event: ArchiveEvent }) {
  return (
    <Link href={`/tur-event/${event.slug}`} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center cursor-pointer">
      <div className="md:col-span-4 relative aspect-[4/3] overflow-hidden rounded-md bg-ink-900">
        <Image
          src={event.cover}
          alt={event.title}
          fill
          sizes="(min-width:768px) 30vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute top-3 left-3">
          <Badge variant="brand">{event.flag}</Badge>
        </div>
      </div>
      <div className="md:col-span-8 space-y-3">
        <p className="text-label uppercase tracking-[0.18em] text-muted-fg">{event.year}</p>
        <h3 className="font-display text-h3 sm:text-h2 leading-tight tracking-tight group-hover:text-brand transition-colors">
          {event.title}
        </h3>
        <p className="text-body text-muted">{event.cities.join(" · ")}</p>
        <div className="flex items-center gap-3 pt-1 text-label uppercase tracking-[0.18em] text-ink group-hover:text-brand transition-colors">
          Detail Tur
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  );
}
