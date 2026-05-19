import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Crumb = { label: string; href?: string };

export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs,
  variant = "light",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
  variant?: "light" | "dark";
  className?: string;
}) {
  const isDark = variant === "dark";
  return (
    <section
      className={cn(
        "relative pt-28 lg:pt-32 pb-10 lg:pb-14 border-b",
        isDark ? "bg-ink-900 text-paper-100 border-line-dark" : "bg-paper border-line",
        className
      )}
    >
      <div className="container-wide space-y-6">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-label uppercase tracking-[0.18em] text-muted-fg">
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-2">
                {c.href ? (
                  <Link href={c.href} className="hover:text-brand transition-colors">
                    {c.label}
                  </Link>
                ) : (
                  <span className={cn(isDark ? "text-paper-100/85" : "text-ink/85")}>{c.label}</span>
                )}
                {i < crumbs.length - 1 && <ChevronRight className="h-3 w-3 opacity-50" />}
              </span>
            ))}
          </nav>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end">
          <div className="lg:col-span-8 space-y-4">
            {eyebrow && (
              <p className={cn("label-eyebrow flex items-center gap-3", isDark && "text-paper-100/70")}>
                <span className={cn("editorial-rule", isDark && "bg-paper-100/70")} aria-hidden="true" />
                {eyebrow}
              </p>
            )}
            <h1 className="font-display text-h1 leading-[1.02] tracking-[-0.025em] text-balance">
              {title}
            </h1>
          </div>
          {description && (
            <p
              className={cn(
                "lg:col-span-4 text-body lg:text-body-lg text-pretty leading-relaxed",
                isDark ? "text-paper-100/70" : "text-muted"
              )}
            >
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
