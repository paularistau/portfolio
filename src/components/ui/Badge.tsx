import { cn } from "@/lib/utils";

type Variant = "default" | "brand" | "success" | "warning" | "danger" | "info" | "outline";

const variants: Record<Variant, string> = {
  default:  "bg-surface-muted text-ink-muted border border-surface-border",
  brand:    "bg-brand-950 text-brand-300 border border-brand-800/60",
  success:  "bg-success/10 text-success border border-success/20",
  warning:  "bg-warning/10 text-warning border border-warning/20",
  danger:   "bg-danger/10 text-danger border border-danger/20",
  info:     "bg-info/10 text-info border border-info/20",
  outline:  "bg-transparent text-ink-muted border border-surface-border",
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
