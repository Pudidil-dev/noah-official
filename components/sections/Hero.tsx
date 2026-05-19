"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Headphones, Play, Ticket, Users } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useAudioStore } from "@/store/audio-store";
import { albums } from "@/data/albums";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=2400&q=80&auto=format&fit=crop";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const playHero = () => {
    const album = albums[0];
    useAudioStore.getState().play(
      {
        id: album.tracks[0].id,
        title: album.tracks[0].title,
        album: album.title,
        artist: "NOAH",
        duration: album.tracks[0].duration,
        cover: album.cover,
      },
      album.tracks.map((t) => ({
        id: t.id,
        title: t.title,
        album: album.title,
        artist: "NOAH",
        duration: t.duration,
        cover: album.cover,
      }))
    );
  };

  return (
    <section
      ref={ref}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink-900 text-paper-100"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <Image
          src={HERO_IMAGE}
          alt="NOAH di atas panggung — silhouette spotlight cinematic"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      {/* Cinematic gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-900/30 via-ink-900/50 to-ink-900" />
      <div className="absolute inset-0 bg-spotlight opacity-90" />
      <div className="absolute inset-0 grain" aria-hidden="true" />

      <motion.div
        style={{ opacity }}
        className="relative z-[2] h-full flex flex-col justify-end pb-28 sm:pb-32 lg:pb-40 container-wide"
      >
        <motion.p
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="text-label uppercase tracking-[0.32em] text-paper-100/65"
        >
          Official · Pop-Rock Indonesia · est. 2000
        </motion.p>

        <h1 className="mt-6 max-w-[18ch] font-display text-[clamp(3.5rem,11vw,9.5rem)] leading-[0.92] tracking-[-0.04em] font-extrabold">
          {"NOAH".split("").map((c, i) => (
            <span key={i} className="inline-block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.25 + i * 0.06,
                }}
                className="inline-block"
              >
                {c}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.65 }}
          className="mt-6 max-w-xl text-body-lg sm:text-lead text-paper-100/85 text-pretty"
        >
          Dari Bandung ke panggung dunia. Sebuah perjalanan dua dekade dalam musik
          pop-rock yang menggetarkan. Dengarkan, lihat, dan rasakan.
        </motion.p>

        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <MagneticButton onClick={playHero}>
            <span className="inline-flex h-12 sm:h-14 items-center gap-3 rounded-full bg-brand px-7 text-label uppercase tracking-[0.18em] text-white hover:bg-brand-600 transition-colors">
              <Headphones className="h-4 w-4" /> Dengarkan Sekarang
            </span>
          </MagneticButton>
          <MagneticButton href="/tur-event">
            <span className="inline-flex h-12 sm:h-14 items-center gap-3 rounded-full border border-paper-100/30 bg-paper-100/5 backdrop-blur px-7 text-label uppercase tracking-[0.18em] text-paper-100 hover:border-paper-100 hover:bg-paper-100 hover:text-ink transition-colors">
              <Ticket className="h-4 w-4" /> Lihat Tur
            </span>
          </MagneticButton>
          <MagneticButton href="/sahabat-noah">
            <span className="inline-flex h-12 sm:h-14 items-center gap-3 rounded-full px-7 text-label uppercase tracking-[0.18em] text-paper-100/85 hover:text-paper-100 transition-colors">
              <Users className="h-4 w-4" /> Gabung Sahabat NOAH
              <ArrowRight className="h-4 w-4" />
            </span>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[2] flex flex-col items-center gap-2"
      >
        <span className="text-label uppercase tracking-[0.3em] text-paper-100/55">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="h-8 w-px bg-paper-100/55"
        />
      </motion.div>

      {/* Bottom right floating "Now" mini player teaser */}
      <Link
        href="/diskografi"
        className="absolute bottom-6 right-4 sm:right-8 z-[2] hidden md:flex items-center gap-3 rounded-full bg-paper-100/10 backdrop-blur-md border border-paper-100/15 px-3 py-2 text-paper-100 hover:bg-paper-100/15 transition-colors group"
      >
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand">
          <Play className="h-3.5 w-3.5 fill-current text-white" />
        </span>
        <div className="pr-2">
          <p className="text-[10px] uppercase tracking-[0.18em] text-paper-100/65">Now Playing</p>
          <p className="text-body-sm font-medium">Separuh Aku — NOAH</p>
        </div>
      </Link>
    </section>
  );
}
