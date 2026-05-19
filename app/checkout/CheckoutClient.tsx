"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  CreditCard,
  Lock,
  ShoppingBag,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Label } from "@/components/ui/Label";
import { EmptyState } from "@/components/ui/EmptyState";
import { useCartStore } from "@/store/cart-store";
import { formatRupiah, cn } from "@/lib/utils";

const SHIPPING_THRESHOLD = 500_000;
const SHIPPING_FEE = 35_000;

const checkoutSchema = z.object({
  email: z.string().email("Email tidak valid"),
  fullName: z.string().min(3, "Nama minimal 3 karakter"),
  phone: z.string().min(8, "Nomor telepon minimal 8 digit"),
  address: z.string().min(10, "Alamat lengkap minimal 10 karakter"),
  city: z.string().min(2, "Kota diperlukan"),
  postal: z.string().min(5, "Kode pos minimal 5 digit"),
  notes: z.string().optional(),
  paymentMethod: z.enum(["transfer", "card", "ewallet"]),
});
type FormValues = z.infer<typeof checkoutSchema>;

const PAYMENT_METHODS = [
  { id: "transfer", label: "Transfer Bank", description: "BCA, Mandiri, BNI, BRI" },
  { id: "card", label: "Kartu Kredit / Debit", description: "Visa, Mastercard, JCB" },
  { id: "ewallet", label: "E-Wallet", description: "GoPay, OVO, DANA, ShopeePay" },
] as const;

export function CheckoutClient() {
  const items = useCartStore((s) => s.items);
  const total = useCartStore((s) => s.total());
  const clear = useCartStore((s) => s.clear);
  const [orderId, setOrderId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { paymentMethod: "transfer" },
  });
  const paymentMethod = watch("paymentMethod");

  const subtotal = total;
  const shipping = subtotal >= SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FEE;
  const grandTotal = subtotal + shipping;

  const onSubmit = async (_values: FormValues) => {
    await new Promise((r) => setTimeout(r, 1100));
    const id = `NOAH-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    setOrderId(id);
    clear();
  };

  if (items.length === 0 && !orderId) {
    return (
      <section className="container-wide py-section">
        <EmptyState
          icon={<ShoppingBag className="h-7 w-7" />}
          title="Tidak ada item untuk di-checkout."
          description="Tambahkan produk ke keranjang sebelum melanjutkan ke checkout."
          action={
            <Button asChild>
              <Link href="/toko">
                Kembali ke Toko <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          }
          className="max-w-2xl mx-auto"
        />
      </section>
    );
  }

  if (orderId) {
    return (
      <section className="container-wide py-section">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mx-auto text-center space-y-6 py-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
            className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-brand text-white mx-auto"
          >
            <CheckCircle2 className="h-10 w-10" />
          </motion.div>
          <div className="space-y-3">
            <p className="label-eyebrow flex items-center justify-center gap-3">
              <span className="editorial-rule" /> Pesanan Diterima <span className="editorial-rule" />
            </p>
            <h2 className="font-display text-h1 sm:text-display leading-[0.96] tracking-tight">
              Terima kasih.
            </h2>
            <p className="text-body-lg text-muted max-w-md mx-auto text-pretty">
              Pesanan kamu sedang kami proses. Konfirmasi pembayaran dan tracking number
              akan dikirim ke email yang terdaftar dalam 24 jam.
            </p>
          </div>
          <div className="inline-flex items-center gap-3 rounded-md border border-line bg-paper-50 px-5 py-3">
            <span className="text-label uppercase tracking-[0.18em] text-muted-fg">Order ID</span>
            <span className="font-mono text-body font-semibold tabular-nums">{orderId}</span>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-4">
            <Button asChild>
              <Link href="/toko">Lanjut Belanja</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/">Kembali ke Beranda</Link>
            </Button>
          </div>
        </motion.div>
      </section>
    );
  }

  return (
    <section className="container-wide py-section grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="lg:col-span-7 space-y-10">
        <Section title="Informasi Pengiriman" step="01">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <Field label="Email" id="email" error={errors.email?.message} className="sm:col-span-2">
              <Input id="email" type="email" autoComplete="email" {...register("email")} aria-invalid={!!errors.email} />
            </Field>
            <Field label="Nama Lengkap" id="fullName" error={errors.fullName?.message}>
              <Input id="fullName" autoComplete="name" {...register("fullName")} aria-invalid={!!errors.fullName} />
            </Field>
            <Field label="No. Telepon" id="phone" error={errors.phone?.message}>
              <Input id="phone" type="tel" autoComplete="tel" {...register("phone")} aria-invalid={!!errors.phone} />
            </Field>
            <Field label="Alamat Lengkap" id="address" error={errors.address?.message} className="sm:col-span-2">
              <Textarea
                id="address"
                rows={3}
                placeholder="Jalan, no. rumah, RT/RW, kelurahan, kecamatan"
                autoComplete="street-address"
                {...register("address")}
                aria-invalid={!!errors.address}
              />
            </Field>
            <Field label="Kota" id="city" error={errors.city?.message}>
              <Input id="city" autoComplete="address-level2" {...register("city")} aria-invalid={!!errors.city} />
            </Field>
            <Field label="Kode Pos" id="postal" error={errors.postal?.message}>
              <Input id="postal" autoComplete="postal-code" {...register("postal")} aria-invalid={!!errors.postal} />
            </Field>
            <Field label="Catatan (opsional)" id="notes" className="sm:col-span-2">
              <Textarea id="notes" rows={2} placeholder="Instruksi khusus untuk kurir…" {...register("notes")} />
            </Field>
          </div>
        </Section>

        <Section title="Metode Pembayaran" step="02">
          <fieldset className="space-y-3">
            <legend className="sr-only">Pilih metode pembayaran</legend>
            {PAYMENT_METHODS.map((method) => {
              const active = paymentMethod === method.id;
              return (
                <label
                  key={method.id}
                  className={cn(
                    "group flex items-center gap-4 rounded-md border p-5 cursor-pointer transition-colors",
                    active
                      ? "border-brand bg-brand/5"
                      : "border-line bg-white hover:border-ink"
                  )}
                >
                  <input
                    type="radio"
                    value={method.id}
                    checked={active}
                    onChange={() => setValue("paymentMethod", method.id, { shouldValidate: true })}
                    className="sr-only"
                  />
                  <span
                    className={cn(
                      "h-5 w-5 rounded-full border-2 inline-flex items-center justify-center shrink-0 transition-colors",
                      active ? "border-brand" : "border-ink/30"
                    )}
                  >
                    {active && <span className="h-2.5 w-2.5 rounded-full bg-brand" />}
                  </span>
                  <span className="flex-1">
                    <span className="block font-medium text-body text-ink">{method.label}</span>
                    <span className="block text-body-sm text-muted">{method.description}</span>
                  </span>
                  <CreditCard
                    className={cn(
                      "h-5 w-5 transition-colors",
                      active ? "text-brand" : "text-ink/30"
                    )}
                  />
                </label>
              );
            })}
          </fieldset>
        </Section>

        <button type="submit" className="sr-only">
          Submit
        </button>
      </form>

      {/* Sidebar: order summary */}
      <aside className="lg:col-span-5 lg:sticky lg:top-32 space-y-5">
        <Card className="p-6 sm:p-7 space-y-5">
          <h2 className="font-display text-h3 leading-tight tracking-tight">Ringkasan Pesanan</h2>
          <ul className="space-y-4 max-h-[280px] overflow-auto pr-1">
            <AnimatePresence initial={false}>
              {items.map((item) => (
                <motion.li
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex gap-3"
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded bg-paper-200">
                    <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
                    <span className="absolute -top-1 -right-1 inline-flex h-5 min-w-5 px-1 items-center justify-center rounded-full bg-ink-900 text-white text-[10px] font-semibold">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-medium text-body-sm text-ink truncate">{item.name}</p>
                      {item.size && (
                        <p className="text-[10px] uppercase tracking-[0.18em] text-muted-fg">
                          Ukuran {item.size}
                        </p>
                      )}
                    </div>
                    <span className="font-semibold text-body-sm text-ink tabular-nums shrink-0">
                      {formatRupiah(item.price * item.quantity)}
                    </span>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <dl className="space-y-3 text-body pt-4 border-t border-line">
            <Row label="Subtotal" value={formatRupiah(subtotal)} />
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
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            onClick={handleSubmit(onSubmit)}
            className="w-full"
          >
            {isSubmitting ? (
              "Memproses…"
            ) : (
              <>
                <Check className="h-4 w-4" /> Konfirmasi Pesanan
              </>
            )}
          </Button>
          <p className="flex items-center justify-center gap-2 text-body-sm text-muted-fg">
            <Lock className="h-3.5 w-3.5" /> Pembayaran dienkripsi end-to-end
          </p>
        </Card>
      </aside>
    </section>
  );
}

function Section({
  title,
  step,
  children,
}: {
  title: string;
  step: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-5">
      <div className="flex items-baseline gap-4 border-t-2 border-ink pt-4">
        <span className="font-display text-h3 leading-none tabular-nums text-brand">{step}</span>
        <h2 className="font-display text-h3 leading-tight tracking-tight">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function Field({
  id,
  label,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && (
        <p role="alert" className="text-body-sm text-brand-500">
          {error}
        </p>
      )}
    </div>
  );
}

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-muted">{label}</dt>
      <dd className={cn("font-medium tabular-nums", highlight ? "text-brand" : "text-ink")}>
        {value}
      </dd>
    </div>
  );
}
