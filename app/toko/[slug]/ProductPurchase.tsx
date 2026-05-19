"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { formatRupiah, cn } from "@/lib/utils";
import type { Product } from "@/data/products";

type Props = { product: Product };

export function ProductPurchase({ product }: Props) {
  const add = useCartStore((s) => s.add);
  const [size, setSize] = useState<string | null>(product.sizes?.[1] ?? null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const requiresSize = !!product.sizes && product.sizes.length > 0;
  const canAdd = !requiresSize || !!size;

  const handleAdd = () => {
    if (!canAdd) return;
    add({
      id: product.id + (size ? `-${size}` : ""),
      name: product.name + (size ? ` (${size})` : ""),
      price: product.price,
      image: product.image,
      size: size ?? undefined,
      quantity: qty,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="space-y-7">
      <div className="space-y-1.5">
        <p className="font-display text-h2 sm:text-h1 leading-tight tracking-tight tabular-nums">
          {formatRupiah(product.price)}
        </p>
        <p className="text-body-sm text-muted">Termasuk PPN. Ongkir dihitung di checkout.</p>
      </div>

      {requiresSize && product.sizes && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="label-eyebrow">Ukuran</p>
            <button
              type="button"
              className="text-label uppercase tracking-[0.18em] text-muted hover:text-brand transition-colors cursor-pointer"
            >
              Panduan Ukuran
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => {
              const active = size === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={cn(
                    "inline-flex h-11 min-w-[3rem] items-center justify-center rounded-md border px-4 text-label uppercase tracking-[0.18em] transition-colors cursor-pointer",
                    active
                      ? "border-brand bg-brand text-white"
                      : "border-line text-ink hover:border-ink"
                  )}
                  aria-pressed={active}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="space-y-3">
        <p className="label-eyebrow">Jumlah</p>
        <div className="inline-flex items-center rounded-md border border-line bg-white">
          <QtyButton onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Kurangi jumlah">
            <Minus className="h-4 w-4" />
          </QtyButton>
          <span className="w-12 text-center text-body font-medium tabular-nums">{qty}</span>
          <QtyButton onClick={() => setQty((q) => q + 1)} aria-label="Tambah jumlah">
            <Plus className="h-4 w-4" />
          </QtyButton>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={handleAdd}
          disabled={!canAdd}
          className="relative inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-md bg-brand px-7 text-label uppercase tracking-[0.18em] text-white hover:bg-brand-600 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <AnimatePresence mode="wait" initial={false}>
            {added ? (
              <motion.span
                key="added"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="inline-flex items-center gap-2"
              >
                <Check className="h-4 w-4" /> Ditambahkan
              </motion.span>
            ) : (
              <motion.span
                key="add"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="inline-flex items-center gap-2"
              >
                <ShoppingBag className="h-4 w-4" /> Tambah ke Keranjang
              </motion.span>
            )}
          </AnimatePresence>
        </button>
        <button
          type="button"
          aria-label="Tambahkan ke wishlist"
          className="inline-flex h-14 w-14 items-center justify-center rounded-md border border-line bg-white text-ink hover:border-brand hover:text-brand transition-colors cursor-pointer"
        >
          <Heart className="h-5 w-5" />
        </button>
      </div>

      {requiresSize && !size && (
        <p className="text-body-sm text-brand-500">Pilih ukuran terlebih dahulu.</p>
      )}
    </div>
  );
}

function QtyButton({
  children,
  onClick,
  ...props
}: {
  children: React.ReactNode;
  onClick?: () => void;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-12 w-12 items-center justify-center text-ink/70 hover:text-brand cursor-pointer transition-colors"
      {...props}
    >
      {children}
    </button>
  );
}
