"use client";

import { useState } from "react";
import { experiments, type Experiment, type ExperimentStatus } from "@/data/experiments";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

const statusConfig: Record<ExperimentStatus, { label: string; variant: "success" | "warning" | "danger" | "info" | "default" }> = {
  running:   { label: "Running",   variant: "success" },
  paused:    { label: "Paused",    variant: "warning" },
  completed: { label: "Completed", variant: "info" },
  draft:     { label: "Draft",     variant: "default" },
};

const filters: Array<{ label: string; value: ExperimentStatus | "all" }> = [
  { label: "All",       value: "all" },
  { label: "Running",   value: "running" },
  { label: "Completed", value: "completed" },
  { label: "Paused",    value: "paused" },
  { label: "Draft",     value: "draft" },
];

interface ExperimentListProps {
  selected: string | null;
  onSelect: (id: string) => void;
}

export function ExperimentList({ selected, onSelect }: ExperimentListProps) {
  const [filter, setFilter] = useState<ExperimentStatus | "all">("all");

  const visible = filter === "all"
    ? experiments
    : experiments.filter((e) => e.status === filter);

  return (
    <div className="flex flex-col h-full">
      {/* Filter tabs */}
      <div className="flex gap-1 p-4 border-b border-surface-border overflow-x-auto shrink-0">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              "px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all duration-150",
              filter === f.value
                ? "bg-brand-600 text-white"
                : "text-ink-muted hover:text-ink hover:bg-surface-muted"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="overflow-y-auto flex-1 p-3 space-y-2">
        {visible.map((exp) => {
          const cfg = statusConfig[exp.status];
          const isSelected = selected === exp.id;
          return (
            <button
              key={exp.id}
              onClick={() => onSelect(exp.id)}
              className={cn(
                "w-full text-left rounded-lg p-3 border transition-all duration-150",
                isSelected
                  ? "border-brand-600/60 bg-brand-950/60"
                  : "border-surface-border bg-surface-card hover:border-brand-800/40 hover:bg-surface-muted/40"
              )}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <span className="text-sm font-medium text-ink leading-snug">{exp.name}</span>
                <Badge variant={cfg.variant}>{cfg.label}</Badge>
              </div>
              <p className="text-xs text-ink-faint line-clamp-2 leading-relaxed">{exp.description}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-[10px] text-ink-faint font-mono">{exp.id}</span>
                <span className="text-[10px] text-ink-faint">·</span>
                <span className="text-[10px] text-ink-faint">{exp.audience.allocation}% traffic</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
