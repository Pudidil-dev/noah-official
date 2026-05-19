"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const schema = z.object({
  email: z.string().email("Masukkan alamat email yang valid"),
});
type FormValues = z.infer<typeof schema>;

type Props = {
  variant?: "light" | "dark";
  ctaLabel?: string;
  className?: string;
};

export function NewsletterForm({ variant = "light", ctaLabel = "Berlangganan", className }: Props) {
  const [submitted, setSubmitted] = useState(false);
  const isDark = variant === "dark";
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (_values: FormValues) => {
    await new Promise((r) => setTimeout(r, 700));
    setSubmitted(true);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={cn("relative", className)} noValidate>
      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col sm:flex-row gap-2 sm:gap-0"
          >
            <label className="sr-only" htmlFor="newsletter-email">
              Alamat Email
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Alamat Email Anda"
              autoComplete="email"
              aria-invalid={!!errors.email}
              {...register("email")}
              className={cn(
                "flex-1 h-12 sm:h-14 px-5 text-body outline-none transition-colors duration-200",
                "rounded-md sm:rounded-r-none border",
                isDark
                  ? "bg-ink-800 border-line-dark text-paper-100 placeholder:text-paper-100/40 focus:border-brand focus:bg-ink-700"
                  : "bg-white border-line text-ink placeholder:text-muted-fg focus:border-brand"
              )}
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                "h-12 sm:h-14 px-7 inline-flex items-center justify-center gap-2 cursor-pointer transition-colors",
                "text-label uppercase tracking-[0.18em]",
                "rounded-md sm:rounded-l-none",
                "bg-brand text-white hover:bg-brand-600 disabled:opacity-60"
              )}
            >
              {isSubmitting ? "Mengirim…" : ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className={cn(
              "flex items-center gap-3 h-12 sm:h-14 px-5 rounded-md border",
              isDark
                ? "bg-ink-700 border-line-dark text-paper-100"
                : "bg-paper-200 border-line text-ink"
            )}
            role="status"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white">
              <Check className="h-4 w-4" />
            </span>
            <span className="font-medium">Terima kasih — kami akan kabari kamu segera.</span>
          </motion.div>
        )}
      </AnimatePresence>
      {errors.email && !submitted && (
        <p
          role="alert"
          className={cn(
            "mt-2 text-body-sm",
            isDark ? "text-brand-300" : "text-brand-500"
          )}
        >
          {errors.email.message}
        </p>
      )}
    </form>
  );
}
