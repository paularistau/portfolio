"use client";

import { useState } from "react";
import Link from "next/link";
import { DocsSidebar } from "@/components/design-system/DocsSidebar";
import { BadgeDocs } from "@/components/design-system/docs/BadgeDocs";
import { ButtonDocs } from "@/components/design-system/docs/ButtonDocs";
import { CardDocs } from "@/components/design-system/docs/CardDocs";
import { SkillTagDocs } from "@/components/design-system/docs/SkillTagDocs";
import { ColorsDocs, TypographyDocs, SpacingDocs } from "@/components/design-system/docs/FoundationDocs";

const panels: Record<string, React.ReactNode> = {
  colors:     <ColorsDocs />,
  typography: <TypographyDocs />,
  spacing:    <SpacingDocs />,
  badge:      <BadgeDocs />,
  button:     <ButtonDocs />,
  card:       <CardDocs />,
  skilltag:   <SkillTagDocs />,
};

export default function DesignSystemPage() {
  const [active, setActive] = useState("badge");

  return (
    <div className="flex flex-col h-screen bg-surface overflow-hidden">
      {/* Top bar */}
      <header className="shrink-0 border-b border-surface-border bg-surface-card px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="text-xs text-ink-faint hover:text-ink transition-colors font-mono"
          >
            ← back to portfolio
          </Link>
          <span className="text-surface-border">|</span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-ink">Design System</span>
            <span className="text-xs text-ink-faint bg-surface-muted px-2 py-0.5 rounded font-mono">v1.0</span>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-3 text-xs text-ink-faint">
          <span>React · TypeScript · Tailwind CSS</span>
          <span className="text-surface-border">|</span>
          <a
            href="https://linkedin.com/in/paularistausouza"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-400 hover:text-brand-300 transition-colors"
          >
            Paula Ristau
          </a>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-56 shrink-0 border-r border-surface-border bg-surface-card overflow-y-auto hidden md:block">
          <DocsSidebar active={active} onSelect={setActive} />
        </aside>

        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          {/* Mobile nav pills */}
          <div className="md:hidden flex gap-2 px-4 py-3 border-b border-surface-border overflow-x-auto bg-surface-card">
            {Object.keys(panels).map((key) => (
              <button
                key={key}
                onClick={() => setActive(key)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all ${
                  active === key
                    ? "bg-brand-600 text-white"
                    : "text-ink-muted bg-surface-muted"
                }`}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            ))}
          </div>

          <div className="max-w-3xl mx-auto px-6 py-10">
            {panels[active]}
          </div>
        </main>
      </div>
    </div>
  );
}
