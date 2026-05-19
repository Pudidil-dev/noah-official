"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Send } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/Select";
import { eventTypes } from "@/data/events";

const schema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Masukkan email yang valid"),
  company: z.string().min(2, "Nama instansi/perusahaan diperlukan"),
  eventType: z.string().min(1, "Pilih tipe event"),
  date: z.string().min(1, "Tanggal diperlukan"),
  message: z.string().min(20, "Pesan minimal 20 karakter"),
});
type FormValues = z.infer<typeof schema>;

export function BookingForm() {
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });
  const eventType = watch("eventType");

  const onSubmit = async (_values: FormValues) => {
    await new Promise((r) => setTimeout(r, 800));
    setDone(true);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <Field label="Nama Lengkap" id="name" error={errors.name?.message}>
          <Input id="name" {...register("name")} aria-invalid={!!errors.name} />
        </Field>
        <Field label="Email" id="email" error={errors.email?.message}>
          <Input id="email" type="email" autoComplete="email" {...register("email")} aria-invalid={!!errors.email} />
        </Field>
        <Field label="Instansi / Perusahaan" id="company" error={errors.company?.message}>
          <Input id="company" {...register("company")} aria-invalid={!!errors.company} />
        </Field>
        <Field label="Tanggal Rencana" id="date" error={errors.date?.message}>
          <Input id="date" type="date" {...register("date")} aria-invalid={!!errors.date} />
        </Field>
        <Field label="Tipe Event" id="eventType" error={errors.eventType?.message} className="sm:col-span-2">
          <Select onValueChange={(v) => setValue("eventType", v, { shouldValidate: true })} value={eventType ?? ""}>
            <SelectTrigger id="eventType" aria-invalid={!!errors.eventType}>
              <SelectValue placeholder="Pilih tipe event" />
            </SelectTrigger>
            <SelectContent>
              {eventTypes.map((t) => (
                <SelectItem key={t.id} value={t.id}>
                  {t.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field label="Detail Inquiry" id="message" error={errors.message?.message} className="sm:col-span-2">
          <Textarea
            id="message"
            rows={5}
            placeholder="Ceritakan visi event Anda, lokasi, kapasitas, dan ekspektasi performa…"
            {...register("message")}
            aria-invalid={!!errors.message}
          />
        </Field>
      </div>
      <AnimatePresence mode="wait">
        {done ? (
          <motion.div
            key="ok"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-3 px-5 py-4 bg-paper-200 border border-line rounded-md"
            role="status"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white">
              <Check className="h-4 w-4" />
            </span>
            <p className="text-body text-ink">
              Inquiry diterima. Tim management NOAH akan menghubungi Anda dalam 2×24 jam.
            </p>
          </motion.div>
        ) : (
          <motion.div key="cta" exit={{ opacity: 0 }} className="flex items-center gap-4">
            <Button type="submit" disabled={isSubmitting} size="lg">
              <Send className="h-4 w-4" />
              {isSubmitting ? "Mengirim…" : "Kirim Inquiry"}
            </Button>
            <p className="text-body-sm text-muted">Respon dalam 2×24 jam kerja.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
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
    <div className={"space-y-2 " + (className ?? "")}>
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
