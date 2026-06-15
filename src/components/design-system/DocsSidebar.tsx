"use client";

import { cn } from "@/lib/utils";

export const sections = [
  { id: "foundations",  label: "Foundations",   items: [
    { id: "colors",     label: "Colors" },
    { id: "typography", label: "Typography" },
    { id: "spacing",    label: "Spacing" },
  ]},
  { id: "components", label: "Components", items: [
    { id: "badge",     label: "Badge" },
    { id: "button",    label: "Button" },
    { id: "card",      label: "Card" },
    { id: "skilltag",  label: "SkillTag" },
  ]},
];

interface DocsSidebarProps {
  active: string;
  onSelect: (id: string) => void;
}

export function DocsSidebar({ active, onSelect }: DocsSidebarProps) {
  return (
    <nav className="py-6 px-4 space-y-6">
      {sections.map((section) => (
        <div key={section.id}>
          <p className="text-[10px] font-mono text-ink-faint uppercase tracking-widest mb-2 px-2">
            {section.label}
          </p>
          <ul className="space-y-0.5">
            {section.items.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => onSelect(item.id)}
                  className={cn(
                    "w-full text-left px-3 py-1.5 rounded-md text-sm transition-all duration-150",
                    active === item.id
                      ? "bg-brand-950 text-brand-300 border border-brand-800/60"
                      : "text-ink-muted hover:text-ink hover:bg-surface-muted"
                  )}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
