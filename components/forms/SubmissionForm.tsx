"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Check, UploadCloud, Send } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/Select";
import { submissionCategories } from "@/data/community";

const schema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Masukkan email yang valid"),
  category: z.string().min(1, "Pilih kategori"),
  message: z.string().min(10, "Tulis pesan minimal 10 karakter"),
});
type FormValues = z.infer<typeof schema>;

export function SubmissionForm() {
  const [done, setDone] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });
  const category = watch("category");

  const onSubmit = async (_values: FormValues) => {
    await new Promise((r) => setTimeout(r, 800));
    setDone(true);
    setFileName(null);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <Field label="Nama Lengkap" id="sub-name" error={errors.name?.message}>
          <Input id="sub-name" {...register("name")} aria-invalid={!!errors.name} />
        </Field>
        <Field label="Email" id="sub-email" error={errors.email?.message}>
          <Input id="sub-email" type="email" autoComplete="email" {...register("email")} aria-invalid={!!errors.email} />
        </Field>
        <Field label="Kategori" id="sub-cat" error={errors.category?.message} className="sm:col-span-2">
          <Select onValueChange={(v) => setValue("category", v, { shouldValidate: true })} value={category ?? ""}>
            <SelectTrigger id="sub-cat" aria-invalid={!!errors.category}>
              <SelectValue placeholder="Pilih kategori" />
            </SelectTrigger>
            <SelectContent>
              {submissionCategories.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <div className="sm:col-span-2 space-y-2">
          <Label htmlFor="sub-file">Upload Karya</Label>
          <label
            htmlFor="sub-file"
            className="flex flex-col items-center justify-center gap-3 border border-dashed border-line rounded-md p-8 text-center bg-paper-50 hover:border-brand cursor-pointer transition-colors"
          >
            <UploadCloud className="h-7 w-7 text-muted-fg" />
            <p className="text-body-sm text-muted">
              {fileName ?? "Drag & drop file di sini atau klik untuk memilih file"}
            </p>
            <p className="text-label uppercase tracking-[0.18em] text-muted-fg">
              JPG, PNG, MP3, MP4 · Max 50MB
            </p>
            <input
              id="sub-file"
              type="file"
              className="sr-only"
              accept="image/*,audio/*,video/*"
              onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
            />
          </label>
        </div>
        <Field label="Pesan / Deskripsi" id="sub-msg" error={errors.message?.message} className="sm:col-span-2">
          <Textarea
            id="sub-msg"
            rows={5}
            placeholder="Ceritakan apa yang ingin kamu bagikan ke komunitas Sahabat NOAH…"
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
            className="flex items-center gap-3 px-5 py-4 bg-paper-200 border border-line rounded-md"
            role="status"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white">
              <Check className="h-4 w-4" />
            </span>
            <p className="text-body">Karya kamu sudah terkirim. Tim moderator akan meninjau dalam 3-5 hari.</p>
          </motion.div>
        ) : (
          <motion.div key="cta" exit={{ opacity: 0 }} className="pt-2">
            <Button type="submit" size="lg" disabled={isSubmitting}>
              <Send className="h-4 w-4" />
              {isSubmitting ? "Mengirim…" : "Kirim Karya"}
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
