import { cn } from "@/lib/utils";

interface SkillTagProps {
  children: React.ReactNode;
  className?: string;
}

export function SkillTag({ children, className }: SkillTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-md text-xs font-mono font-medium",
        "bg-surface-muted text-brand-300 border border-brand-900/40",
        "hover:border-brand-600/60 hover:text-brand-200 transition-colors duration-150",
        className
      )}
    >
      {children}
    </span>
  );
}
