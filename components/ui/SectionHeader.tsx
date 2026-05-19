import { cn } from "@/lib/utils";
import { Reveal, RevealItem } from "@/components/animation/Reveal";
import { AnimatedText } from "@/components/animation/AnimatedText";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  rule?: boolean;
  className?: string;
  as?: "h1" | "h2";
  children?: React.ReactNode;
};

/** Editorial section header — eyebrow label, large display title, optional description. */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  rule = true,
  className,
  as = "h2",
  children,
}: Props) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {(eyebrow || rule) && (
        <RevealItem className={cn("flex items-center gap-3", align === "center" && "justify-center")}>
          {rule && <span className="editorial-rule" aria-hidden="true" />}
          {eyebrow && (
            <span className="label-eyebrow">{eyebrow}</span>
          )}
          {rule && align === "center" && <span className="editorial-rule" aria-hidden="true" />}
        </RevealItem>
      )}
      <RevealItem>
        <AnimatedText
          as={as}
          text={title}
          className={cn(
            "font-display text-balance",
            as === "h1" ? "text-h1 sm:text-display" : "text-h2 sm:text-h1"
          )}
        />
      </RevealItem>
      {description && (
        <RevealItem
          className={cn(
            "max-w-prose text-body-lg text-muted leading-relaxed text-pretty",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </RevealItem>
      )}
      {children && <RevealItem>{children}</RevealItem>}
    </Reveal>
  );
}
