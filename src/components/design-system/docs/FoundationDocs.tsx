import { DocSection, PreviewBox, CodeBlock, SectionDivider } from "../DocSection";

const colors = [
  { name: "brand-300", hex: "#a5bbfc", bg: "bg-brand-300",  label: "Accent light" },
  { name: "brand-400", hex: "#8094f8", bg: "bg-brand-400",  label: "Accent" },
  { name: "brand-600", hex: "#4f52e5", bg: "bg-brand-600",  label: "Primary" },
  { name: "brand-950", hex: "#1e1d4c", bg: "bg-brand-950",  label: "Primary deep" },
  { name: "surface",         hex: "#0f1117", bg: "bg-surface",         label: "Page background" },
  { name: "surface-card",    hex: "#161b27", bg: "bg-surface-card",    label: "Card background" },
  { name: "surface-muted",   hex: "#1e2535", bg: "bg-surface-muted",   label: "Muted surface" },
  { name: "surface-border",  hex: "#2a3347", bg: "bg-surface-border",  label: "Borders" },
  { name: "ink",             hex: "#f1f5f9", bg: "bg-ink",             label: "Primary text" },
  { name: "ink-muted",       hex: "#94a3b8", bg: "bg-ink-muted",       label: "Secondary text" },
  { name: "ink-faint",       hex: "#475569", bg: "bg-ink-faint",       label: "Disabled / hint" },
  { name: "success",         hex: "#22c55e", bg: "bg-success",         label: "Success" },
  { name: "warning",         hex: "#f59e0b", bg: "bg-warning",         label: "Warning" },
  { name: "danger",          hex: "#ef4444", bg: "bg-danger",          label: "Danger" },
  { name: "info",            hex: "#38bdf8", bg: "bg-info",            label: "Info" },
];

const typeScale = [
  { name: "text-xs",   size: "12px", weight: "400", sample: "Component metadata, timestamps, mono labels" },
  { name: "text-sm",   size: "14px", weight: "400", sample: "Body copy, bullet points, card content" },
  { name: "text-base", size: "16px", weight: "400", sample: "Paragraph text, section body" },
  { name: "text-lg",   size: "18px", weight: "600", sample: "Card headings, sub-section titles" },
  { name: "text-2xl",  size: "24px", weight: "700", sample: "Section headings" },
  { name: "text-4xl",  size: "36px", weight: "700", sample: "Page titles" },
  { name: "text-7xl",  size: "72px", weight: "700", sample: "Hero display" },
];

const spacing = [
  { token: "gap-1.5",  px: "6px",  use: "Between tags / badges" },
  { token: "gap-2",    px: "8px",  use: "Icon + label pairs" },
  { token: "gap-4",    px: "16px", use: "CTA button group" },
  { token: "px-3 py-1.5", px: "12px / 6px", use: "Button sm, nav links" },
  { token: "px-4 py-2",   px: "16px / 8px", use: "Button md (default)" },
  { token: "px-6 py-3",   px: "24px / 12px", use: "Button lg, hero CTAs" },
  { token: "p-4 / p-6",   px: "16px / 24px", use: "Card inner padding" },
  { token: "py-24",        px: "96px", use: "Section vertical rhythm" },
];

export function ColorsDocs() {
  return (
    <DocSection id="colors" title="Colors" description="All colors are defined as Tailwind config extensions and CSS variables. The palette is split into brand, surface, ink, and semantic groups.">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {colors.map((c) => (
          <div key={c.name} className="rounded-lg border border-surface-border overflow-hidden">
            <div className={`h-12 ${c.bg}`} />
            <div className="p-2.5 bg-surface-card">
              <p className="text-xs font-mono text-ink">{c.name}</p>
              <p className="text-[10px] text-ink-faint mt-0.5">{c.label} · {c.hex}</p>
            </div>
          </div>
        ))}
      </div>
      <CodeBlock code={`// tailwind.config.ts
colors: {
  brand: {
    300: "#a5bbfc", 400: "#8094f8",
    600: "#4f52e5", 950: "#1e1d4c",
  },
  surface: {
    DEFAULT: "#0f1117", card: "#161b27",
    muted: "#1e2535",   border: "#2a3347",
  },
  ink: {
    DEFAULT: "#f1f5f9", muted: "#94a3b8", faint: "#475569",
  },
  success: "#22c55e", warning: "#f59e0b",
  danger: "#ef4444",  info: "#38bdf8",
}`} />
    </DocSection>
  );
}

export function TypographyDocs() {
  return (
    <DocSection id="typography" title="Typography" description="Inter for UI text, JetBrains Mono for code and labels. Type scale uses Tailwind defaults with semantic roles.">
      <div className="space-y-3">
        {typeScale.map((t) => (
          <div key={t.name} className="flex items-baseline gap-4 py-3 border-b border-surface-border/50 last:border-0">
            <span className="font-mono text-[10px] text-ink-faint w-20 shrink-0">{t.name}</span>
            <span
              className="text-ink leading-none"
              style={{ fontSize: t.size, fontWeight: t.weight }}
            >
              Aa
            </span>
            <div className="ml-auto text-right shrink-0">
              <p className="text-xs text-ink-faint">{t.size} / {t.weight}</p>
              <p className="text-[10px] text-ink-faint/60 mt-0.5 hidden md:block">{t.sample}</p>
            </div>
          </div>
        ))}
      </div>
      <CodeBlock code={`// Font families
fontFamily: {
  sans: ["var(--font-inter)", "system-ui", "sans-serif"],
  mono: ["var(--font-mono)", "monospace"],
}

// Usage
<h1 className="text-7xl font-bold">Hero</h1>
<p  className="text-sm text-ink-muted">Body</p>
<code className="font-mono text-xs text-brand-300">tag</code>`} />
    </DocSection>
  );
}

export function SpacingDocs() {
  return (
    <DocSection id="spacing" title="Spacing" description="Spacing follows Tailwind's 4px base grid. These are the semantic usage conventions applied across the system.">
      <div className="rounded-xl border border-surface-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-surface-border bg-surface-muted">
              <th className="py-2.5 px-4 text-left text-xs font-semibold text-ink-muted">Token</th>
              <th className="py-2.5 px-4 text-left text-xs font-semibold text-ink-muted">Value</th>
              <th className="py-2.5 px-4 text-left text-xs font-semibold text-ink-muted hidden md:table-cell">Usage</th>
            </tr>
          </thead>
          <tbody>
            {spacing.map((s, i) => (
              <tr key={s.token} className={i % 2 === 0 ? "" : "bg-surface-muted/30"}>
                <td className="py-2.5 px-4 font-mono text-xs text-brand-300">{s.token}</td>
                <td className="py-2.5 px-4 text-xs text-ink-faint">{s.px}</td>
                <td className="py-2.5 px-4 text-xs text-ink-muted hidden md:table-cell">{s.use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DocSection>
  );
}
