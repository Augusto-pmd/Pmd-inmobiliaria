import { cn } from "@/lib/utils";

type Tone = "brand" | "gold" | "ink" | "success" | "neutral";

const TONES: Record<Tone, string> = {
  brand: "bg-brand-50 text-brand-700 border-brand-100",
  gold: "bg-gold-50 text-gold-700 border-gold-200",
  ink: "bg-ink-900 text-white border-ink-900",
  success: "bg-emerald-50 text-emerald-700 border-emerald-100",
  neutral: "bg-ink-100 text-ink-700 border-ink-200",
};

export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        TONES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
