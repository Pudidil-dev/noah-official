"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, ShieldCheck, Truck, Undo2 } from "lucide-react";
import { useCartStore, type CartItem } from "@/store/cart-store";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatRupiah, cn } from "@/lib/utils";

const PERKS = [
  { icon: Truck, label: "Gratis ongkir di atas Rp 500.000" },
  { icon: ShieldCheck, label: "100% produk resmi bergaransi" },
  { icon: Undo2, label: "30 hari pengembalian" },
];

const SHIPPING_THRESHOLD = 500_000;
const SHIPPING_FEE = 35_000;

export function CartClient() {
  const items = useCartStore((s) => s.items);
  const total = useCartStore((s) => s.total());
  const setQty = useCartStore((s) => s.setQuantity);
  const remove = useCartStore((s) => s.remove);
  const clear = useCartStore((s) => s.clear);

  const subtotal = total;
  const shipping = subtotal >= SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FEE;
  const grandTotal = subtotal + shipping;
  const remainingForFreeShipping = Math.max(0, SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / SHIPPING_THRESHOLD) * 100);

  if (items.length === 0) {
    return (
      <section className="container-wide py-section">
        <EmptyState
          icon={<ShoppingBag className="h-7 w-7" />}
          title="Keranjang kamu masih kosong."
          description="Mulai dari koleksi merchandise resmi NOAH 2024 — beberapa item hanya tersedia dalam edisi terbatas."
          action={
            <Button asChild>
              <Link href="/toko">
                Belanja Sekarang <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          }
          className="max-w-2xl mx-auto"
        />
      </section>
    );
  }

  return (
    <section className="container-wide py-section grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-8 space-y-6">
        {/* Free shipping progress */}
        {subtotal < SHIPPING_THRESHOLD && (
          <Card className="p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between gap-4">
              <p className="text-body text-ink/85">
                {remainingForFreeShipping > 0 ? (
                  <>
                    Belanja {" "}
                    <span className="font-semibold text-ink">{formatRupiah(remainingForFreeShipping)}</span>{" "}
                    lagi untuk dapat <span className="text-brand font-semibold">gratis ongkir</span>.
                  </>
                ) : (
                  <span className="text-brand font-semibold">Gratis ongkir aktif untuk pesanan ini.</span>
                )}
              </p>
              <Truck className="h-5 w-5 text-brand shrink-0" />
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-paper-200">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="h-full bg-brand"
              />
            </div>
          </Card>
        )}

        <div className="space-y-3">
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <CartLine
                key={item.id}
                item={item}
                onQty={(q) => setQty(item.id, q)}
                onRemove={() => remove(item.id)}
              />
            ))}
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-line">
          <button
            type="button"
            onClick={clear}
            className="inline-flex items-center gap-2 text-label uppercase tracking-[0.18em] text-muted hover:text-brand transition-colors cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" /> Kosongkan keranjang
          </button>
          <Link
            href="/toko"
            className="inline-flex items-center gap-2 text-label uppercase tracking-[0.18em] text-ink hover:text-brand transition-colors"
          >
            Lanjut Belanja <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Order summary */}
      <aside className="lg:col-span-4 lg:sticky lg:top-32 space-y-5">
        <Card className="p-6 sm:p-7 space-y-5">
          <h2 className="font-display text-h3 leading-tight tracking-tight">Ringkasan Pesanan</h2>
          <dl className="space-y-3 text-body">
            <Row label={`Subtotal (${items.length} item)`} value={formatRupiah(subtotal)} />
            <Row
              label="Ongkos kirim"
              value={shipping === 0 ? "GRATIS" : formatRupiah(shipping)}
              highlight={shipping === 0}
            />
            <div className="border-t border-line pt-3 flex items-baseline justify-between gap-3">
              <dt className="text-label uppercase tracking-[0.18em] text-muted-fg">Total</dt>
              <dd className="font-display text-h3 leading-none tracking-tight tabular-nums">
                {formatRupiah(grandTotal)}
              </dd>
            </div>
          </dl>
          <Button asChild size="lg" className="w-full">
            <Link href="/checkout">
              Lanjutkan ke Checkout <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <p className="text-body-sm text-muted-fg text-center">
            Pajak dihitung di langkah berikutnya
          </p>
        </Card>

        <ul className="space-y-3 px-1">
          {PERKS.map((p) => (
            <li key={p.label} className="flex items-center gap-3 text-body-sm text-muted">
              <p.icon className="h-4 w-4 text-brand shrink-0" />
              {p.label}
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
}

function CartLine({
  item,
  onQty,
  onRemove,
}: {
  item: CartItem;
  onQty: (q: number) => void;
  onRemove: () => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, height: 0, marginBottom: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card className="grid grid-cols-[5rem_1fr_auto] sm:grid-cols-[6rem_1fr_auto_auto] gap-4 p-4 sm:p-5 items-center hover:shadow-card-hover">
        <div className="relative h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-md bg-paper-200">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0 space-y-1">
          <h3 className="font-medium text-body text-ink truncate">{item.name}</h3>
          {item.size && (
            <p className="text-label uppercase tracking-[0.18em] text-muted-fg">Ukuran: {item.size}</p>
          )}
          <p className="text-body-sm text-muted tabular-nums">{formatRupiah(item.price)}</p>
        </div>
        <div className="inline-flex items-center rounded-md border border-line bg-white">
          <QtyBtn onClick={() => onQty(item.quantity - 1)} ariaLabel="Kurangi jumlah">
            <Minus className="h-3.5 w-3.5" />
          </QtyBtn>
          <span className="w-9 text-center text-body font-medium tabular-nums">{item.quantity}</span>
          <QtyBtn onClick={() => onQty(item.quantity + 1)} ariaLabel="Tambah jumlah">
            <Plus className="h-3.5 w-3.5" />
          </QtyBtn>
        </div>
        <div className="col-span-3 sm:col-span-1 flex items-center justify-between sm:justify-end gap-4 sm:gap-3 sm:flex-col sm:items-end">
          <span className="font-semibold text-body text-ink tabular-nums">
            {formatRupiah(item.price * item.quantity)}
          </span>
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Hapus ${item.name} dari keranjang`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted hover:text-brand hover:bg-paper-200 cursor-pointer transition-colors"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </Card>
    </motion.div>
  );
}

function QtyBtn({
  children,
  onClick,
  ariaLabel,
}: {
  children: React.ReactNode;
  onClick: () => void;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="inline-flex h-10 w-10 items-center justify-center text-ink/70 hover:text-brand cursor-pointer transition-colors"
    >
      {children}
    </button>
  );
}

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-muted">{label}</dt>
      <dd
        className={cn(
          "font-medium tabular-nums",
          highlight ? "text-brand" : "text-ink"
        )}
      >
        {value}
      </dd>
    </div>
  );
}
