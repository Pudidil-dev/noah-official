"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Search, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { PRIMARY_NAV } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { MobileNav } from "./MobileNav";

export function Navbar() {
  const pathname = usePathname();
  const { scrolled, direction } = useScrollDirection();
  const cartCount = useCartStore((s) => s.count());
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lang, setLang] = useState<"ID" | "EN">("ID");

  // Close mobile nav on route change
  useEffect(() => setMobileOpen(false), [pathname]);

  // Lock body scroll when mobile nav is open
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const hidden = direction === "down" && scrolled && !mobileOpen;

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-[backdrop-filter,background,border] duration-300",
          scrolled
            ? "bg-paper/85 backdrop-blur-md border-b border-line/60"
            : "bg-transparent border-b border-transparent"
        )}
      >
        <div className="container-wide flex h-16 lg:h-20 items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="NOAH — beranda"
            className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-ink hover:text-brand transition-colors"
          >
            NOAH
          </Link>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {PRIMARY_NAV.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-active={isActive}
                  className={cn(
                    "animated-underline text-label uppercase tracking-[0.18em] text-ink/80 hover:text-ink transition-colors",
                    isActive && "text-ink nav-active"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/search"
              aria-label="Cari"
              className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-ink/5 cursor-pointer transition-colors"
            >
              <Search className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setLang(lang === "ID" ? "EN" : "ID")}
              aria-label="Ganti bahasa"
              className="hidden sm:inline-flex h-10 items-center justify-center rounded-full px-3 text-label uppercase tracking-[0.16em] text-ink/70 hover:text-ink hover:bg-ink/5 cursor-pointer transition-colors"
            >
              {lang} / {lang === "ID" ? "EN" : "ID"}
            </button>
            <Link
              href="/keranjang"
              aria-label={`Keranjang belanja, ${cartCount} item`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-ink/5 cursor-pointer transition-colors"
            >
              <ShoppingBag className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 inline-flex h-4 min-w-4 px-1 items-center justify-center rounded-full bg-brand text-white text-[10px] font-semibold">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka menu"
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-ink/5 cursor-pointer transition-colors"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <MobileNav
            onClose={() => setMobileOpen(false)}
            currentPath={pathname}
          />
        )}
      </AnimatePresence>
    </>
  );
}
