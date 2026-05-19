"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { PRIMARY_NAV, SOCIAL_LINKS } from "@/data/navigation";
import { cn } from "@/lib/utils";

type Props = {
  onClose: () => void;
  currentPath: string;
};

export function MobileNav({ onClose, currentPath }: Props) {
  return (
    <motion.div
      initial={{ y: "-100%" }}
      animate={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[60] bg-paper lg:hidden flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Menu utama"
    >
      <div className="flex h-16 items-center justify-between px-5">
        <span className="font-display text-xl font-extrabold tracking-tight">NOAH</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-ink/5 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <nav aria-label="Mobile primary" className="flex-1 overflow-auto px-5 pb-12">
        <ul className="space-y-1 pt-6">
          {PRIMARY_NAV.map((item, i) => {
            const isActive =
              currentPath === item.href ||
              (item.href !== "/" && currentPath.startsWith(item.href));
            return (
              <li key={item.href}>
                <motion.div
                  initial={{ y: 28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "group flex items-baseline justify-between border-b border-line py-5",
                      isActive && "text-brand"
                    )}
                  >
                    <span className="font-display text-h2 font-bold tracking-tight">
                      {item.label}
                    </span>
                    <span className="text-label uppercase tracking-[0.18em] text-muted-fg">
                      0{i + 1}
                    </span>
                  </Link>
                </motion.div>
              </li>
            );
          })}
        </ul>
        <div className="pt-12 space-y-4">
          <p className="label-eyebrow">Ikuti</p>
          <div className="flex gap-5">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-body text-ink/70 hover:text-brand transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </motion.div>
  );
}
