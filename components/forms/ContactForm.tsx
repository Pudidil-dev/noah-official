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

const schema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Masukkan email yang valid"),
  subject: z.string().min(3, "Subjek minimal 3 karakter"),
  message: z.string().min(20, "Pesan minimal 20 karakter"),
});
type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (_values: FormValues) => {
    await new Promise((r) => setTimeout(r, 700));
    setDone(true);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <Field label="Nama" id="c-name" error={errors.name?.message}>
          <Input id="c-name" {...register("name")} aria-invalid={!!errors.name} />
        </Field>
        <Field label="Email" id="c-email" error={errors.email?.message}>
          <Input id="c-email" type="email" autoComplete="email" {...register("email")} aria-invalid={!!errors.email} />
        </Field>
        <Field label="Subjek" id="c-subject" error={errors.subject?.message} className="sm:col-span-2">
          <Input id="c-subject" {...register("subject")} aria-invalid={!!errors.subject} />
        </Field>
        <Field label="Pesan" id="c-msg" error={errors.message?.message} className="sm:col-span-2">
          <Textarea id="c-msg" rows={6} {...register("message")} aria-invalid={!!errors.message} />
        </Field>
      </div>
      <AnimatePresence mode="wait">
        {done ? (
          <motion.div
            key="ok"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 px-5 py-4 bg-paper-200 border border-line rounded-md"
            role="status"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white">
              <Check className="h-4 w-4" />
            </span>
            <p className="text-body">Pesan terkirim. Kami akan membalas dalam 1-2 hari kerja.</p>
          </motion.div>
        ) : (
          <motion.div key="cta" exit={{ opacity: 0 }}>
            <Button type="submit" size="lg" disabled={isSubmitting}>
              <Send className="h-4 w-4" />
              {isSubmitting ? "Mengirim…" : "Kirim Pesan"}
            </Button>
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
