"use client";

import { useState } from "react";
import Link from "next/link";
import { ExperimentList } from "@/components/dashboard/ExperimentList";
import { ExperimentDetail } from "@/components/dashboard/ExperimentDetail";
import { StatsBar } from "@/components/dashboard/StatsBar";

export default function DashboardPage() {
  const [selected, setSelected] = useState<string | null>("exp-001");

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
            <span className="inline-block w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-sm font-semibold text-ink">Experiment Platform</span>
            <span className="text-xs text-ink-faint bg-surface-muted px-2 py-0.5 rounded font-mono">demo</span>
          </div>
        </div>
        <div className="text-xs text-ink-faint hidden md:block">
          A showcase by{" "}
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

      {/* Stats */}
      <StatsBar />

      {/* Main split layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-72 shrink-0 border-r border-surface-border bg-surface-card overflow-hidden flex flex-col">
          <div className="px-4 pt-4 pb-2 shrink-0">
            <h1 className="text-xs font-semibold text-ink-faint uppercase tracking-wider font-mono">
              Experiments
            </h1>
          </div>
          <ExperimentList selected={selected} onSelect={setSelected} />
        </aside>

        {/* Detail panel */}
        <main className="flex-1 overflow-hidden bg-surface">
          {selected ? (
            <ExperimentDetail experimentId={selected} />
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center px-6">
              <div className="text-4xl mb-4">🧪</div>
              <h2 className="text-lg font-semibold text-ink mb-2">Select an experiment</h2>
              <p className="text-sm text-ink-muted max-w-sm">
                Click any experiment in the sidebar to view its configuration, audience segmentation, and results.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
