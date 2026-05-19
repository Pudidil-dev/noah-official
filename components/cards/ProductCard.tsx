"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { formatRupiah } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import type { Product } from "@/data/products";

type Props = { product: Product; index?: number; variant?: "grid" | "limited" };

export function ProductCard({ product, index = 0, variant = "grid" }: Props) {
  const add = useCartStore((s) => s.add);
  const isLimited = variant === "limited";

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    add({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.04 }}
      className={
        isLimited
          ? "group relative grid grid-cols-1 sm:grid-cols-2 gap-6 p-6 sm:p-8 bg-ink-900 text-paper-100 rounded-md overflow-hidden"
          : "group relative flex flex-col gap-3"
      }
    >
      {isLimited && (
        <div className="absolute top-4 left-4 flex items-center gap-2 z-[2]">
          <Badge variant="brand">LIMITED</Badge>
          {product.remaining != null && (
            <span className="text-label uppercase tracking-[0.18em] text-paper-100/70">
              Sisa {product.remaining} item
            </span>
          )}
        </div>
      )}
      <Link
        href={`/toko/${product.slug}`}
        aria-label={`Lihat detail ${product.name}`}
        className={
          isLimited
            ? "relative aspect-[4/5] sm:aspect-square overflow-hidden rounded-md bg-ink-700 cursor-pointer"
            : "relative aspect-square overflow-hidden rounded-md bg-paper-200 cursor-pointer"
        }
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        {!isLimited && product.badge && (
          <div className="absolute top-3 left-3">
            <Badge variant={product.badge === "LIMITED" ? "limited" : "brand"}>{product.badge}</Badge>
          </div>
        )}
      </Link>

      <div className={isLimited ? "flex flex-col justify-center gap-5" : "space-y-2"}>
        <Link href={`/toko/${product.slug}`} className="space-y-1.5 cursor-pointer">
          <h3
            className={
              isLimited
                ? "font-display text-h2 sm:text-h1 leading-[1.05] tracking-tight group-hover:text-brand transition-colors"
                : "font-medium text-body sm:text-body-lg text-ink leading-snug group-hover:text-brand transition-colors"
            }
          >
            {product.name}
          </h3>
          <p className={isLimited ? "text-body-lg text-paper-100/65" : "text-body-sm text-muted"}>
            {product.description}
          </p>
        </Link>
        <div
          className={
            isLimited
              ? "flex items-center justify-between gap-4 pt-3 border-t border-paper-100/15"
              : "flex items-center justify-between gap-3 pt-1"
          }
        >
          <span
            className={
              isLimited
                ? "font-display text-h3 font-semibold tabular-nums"
                : "font-semibold text-body sm:text-body-lg text-ink tabular-nums"
            }
          >
            {formatRupiah(product.price)}
          </span>
          {isLimited ? (
            <Link
              href={`/toko/${product.slug}`}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-5 text-label uppercase tracking-[0.18em] text-white hover:bg-brand-600 transition-colors cursor-pointer"
            >
              Beli Sekarang
            </Link>
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              aria-label={`Tambahkan ${product.name} ke keranjang`}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-ink/15 px-4 text-label uppercase tracking-[0.18em] text-ink hover:border-brand hover:text-white hover:bg-brand transition-colors cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5" /> Tambah
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
