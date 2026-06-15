import { cn } from "@/lib/utils";

interface DocSectionProps {
  id: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export function DocSection({ id, title, description, children, className }: DocSectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-20", className)}>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-ink mb-1">{title}</h2>
        {description && <p className="text-sm text-ink-muted leading-relaxed">{description}</p>}
      </div>
      {children}
    </section>
  );
}

interface PreviewBoxProps {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}

export function PreviewBox({ children, className, dark = true }: PreviewBoxProps) {
  return (
    <div
      className={cn(
        "rounded-t-xl border border-surface-border p-8 flex flex-wrap items-center gap-4",
        dark ? "bg-surface" : "bg-white",
        className
      )}
    >
      {children}
    </div>
  );
}

interface CodeBlockProps {
  code: string;
}

export function CodeBlock({ code }: CodeBlockProps) {
  return (
    <div className="relative rounded-b-xl bg-surface-card border border-t-0 border-surface-border overflow-x-auto">
      <pre className="p-4 text-xs text-ink-muted font-mono leading-relaxed overflow-x-auto">
        <code>{code}</code>
      </pre>
    </div>
  );
}

interface PropsTableProps {
  props: Array<{
    name: string;
    type: string;
    default?: string;
    required?: boolean;
    description: string;
  }>;
}

export function PropsTable({ props }: PropsTableProps) {
  return (
    <div className="rounded-xl border border-surface-border overflow-hidden mt-6">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-surface-border bg-surface-muted">
            <th className="py-2.5 px-4 text-left text-xs font-semibold text-ink-muted">Prop</th>
            <th className="py-2.5 px-4 text-left text-xs font-semibold text-ink-muted">Type</th>
            <th className="py-2.5 px-4 text-left text-xs font-semibold text-ink-muted">Default</th>
            <th className="py-2.5 px-4 text-left text-xs font-semibold text-ink-muted hidden md:table-cell">Description</th>
          </tr>
        </thead>
        <tbody>
          {props.map((p, i) => (
            <tr
              key={p.name}
              className={cn("border-b border-surface-border/50 last:border-0", i % 2 === 0 ? "" : "bg-surface-muted/30")}
            >
              <td className="py-2.5 px-4">
                <span className="font-mono text-xs text-brand-300">{p.name}</span>
                {p.required && <span className="ml-1 text-danger text-xs">*</span>}
              </td>
              <td className="py-2.5 px-4">
                <span className="font-mono text-xs text-ink-faint bg-surface-muted px-1.5 py-0.5 rounded">
                  {p.type}
                </span>
              </td>
              <td className="py-2.5 px-4 text-xs text-ink-faint font-mono">
                {p.default ?? <span className="text-ink-faint/40">—</span>}
              </td>
              <td className="py-2.5 px-4 text-xs text-ink-muted hidden md:table-cell">{p.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface SectionDividerProps { label?: string }
export function SectionDivider({ label }: SectionDividerProps) {
  return (
    <div className="flex items-center gap-3 my-8">
      <div className="flex-1 h-px bg-surface-border" />
      {label && <span className="text-xs text-ink-faint font-mono">{label}</span>}
      <div className="flex-1 h-px bg-surface-border" />
    </div>
  );
}
