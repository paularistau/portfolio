"use client";

import { experiments, type ExperimentStatus } from "@/data/experiments";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { SkillTag } from "@/components/ui/SkillTag";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";

const statusConfig: Record<ExperimentStatus, { variant: "success" | "warning" | "danger" | "info" | "default" }> = {
  running:   { variant: "success" },
  paused:    { variant: "warning" },
  completed: { variant: "info" },
  draft:     { variant: "default" },
};

interface ExperimentDetailProps {
  experimentId: string;
}

export function ExperimentDetail({ experimentId }: ExperimentDetailProps) {
  const exp = experiments.find((e) => e.id === experimentId);

  if (!exp) {
    return (
      <div className="flex items-center justify-center h-full text-ink-muted">
        Select an experiment to view details
      </div>
    );
  }

  const cfg = statusConfig[exp.status];

  return (
    <div className="overflow-y-auto h-full p-6 space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2 flex-wrap">
          <h2 className="text-xl font-bold text-ink">{exp.name}</h2>
          <Badge variant={cfg.variant}>{exp.status.charAt(0).toUpperCase() + exp.status.slice(1)}</Badge>
        </div>
        <p className="text-sm text-ink-muted mb-3 leading-relaxed">{exp.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {exp.tags.map((t) => <SkillTag key={t}>{t}</SkillTag>)}
        </div>
      </div>

      {/* Meta grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Owner",       value: exp.owner },
          { label: "Traffic",     value: `${exp.audience.allocation}%` },
          { label: "Segment",     value: exp.audience.segment },
          { label: "Markets",     value: exp.audience.countries.join(", ") },
          { label: "Started",     value: exp.startDate },
          { label: "Ended",       value: exp.endDate ?? "—" },
        ].map(({ label, value }) => (
          <div key={label} className="rounded-lg bg-surface-muted border border-surface-border p-3">
            <p className="text-[10px] text-ink-faint font-mono uppercase tracking-wider mb-1">{label}</p>
            <p className="text-sm text-ink font-medium truncate">{value}</p>
          </div>
        ))}
      </div>

      {/* Hypothesis */}
      <Card>
        <CardContent className="py-4">
          <p className="text-[10px] text-brand-400 font-mono uppercase tracking-wider mb-1">Hypothesis</p>
          <p className="text-sm text-ink-muted italic leading-relaxed">&ldquo;{exp.hypothesis}&rdquo;</p>
        </CardContent>
      </Card>

      {/* Variants */}
      <Card>
        <CardHeader>
          <h3 className="text-sm font-semibold text-ink">Variants</h3>
        </CardHeader>
        <CardContent className="py-4 space-y-3">
          {exp.variants.map((v) => (
            <div key={v.name} className="flex items-center justify-between gap-4">
              <span className="text-sm text-ink-muted">{v.name}</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 rounded-full bg-surface-border overflow-hidden">
                  <div
                    className="h-full rounded-full bg-brand-600"
                    style={{ width: `${v.allocation}%` }}
                  />
                </div>
                <span className="text-xs text-ink-faint font-mono w-8 text-right">{v.allocation}%</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Metrics */}
      {exp.metrics.length > 0 && (
        <Card>
          <CardHeader>
            <h3 className="text-sm font-semibold text-ink">Results</h3>
          </CardHeader>
          <CardContent className="py-0 pb-2">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-border">
                  <th className="py-2 text-left text-xs text-ink-faint font-medium">Metric</th>
                  <th className="py-2 text-right text-xs text-ink-faint font-medium">Control</th>
                  <th className="py-2 text-right text-xs text-ink-faint font-medium">Variant</th>
                  <th className="py-2 text-right text-xs text-ink-faint font-medium">Uplift</th>
                  <th className="py-2 text-right text-xs text-ink-faint font-medium">Sig.</th>
                </tr>
              </thead>
              <tbody>
                {exp.metrics.map((m) => {
                  const positive = m.uplift > 0;
                  return (
                    <tr key={m.name} className="border-b border-surface-border/50 last:border-0">
                      <td className="py-2.5 text-ink-muted text-xs">{m.name}</td>
                      <td className="py-2.5 text-right font-mono text-xs text-ink">{m.control}</td>
                      <td className="py-2.5 text-right font-mono text-xs text-ink">{m.variant}</td>
                      <td className={`py-2.5 text-right font-mono text-xs font-semibold ${positive ? "text-success" : "text-danger"}`}>
                        {positive ? "+" : ""}{m.uplift}%
                      </td>
                      <td className="py-2.5 text-right">
                        <Badge variant={m.significant ? "success" : "default"}>
                          {m.significant ? "✓ Yes" : "No"}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      {/* Chart */}
      {exp.dailyData.length > 0 && (
        <Card>
          <CardHeader>
            <h3 className="text-sm font-semibold text-ink">Performance over Time</h3>
          </CardHeader>
          <CardContent className="py-4">
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={exp.dailyData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a3347" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#475569" }} />
                <YAxis tick={{ fontSize: 11, fill: "#475569" }} />
                <Tooltip
                  contentStyle={{ background: "#161b27", border: "1px solid #2a3347", borderRadius: "8px", fontSize: "12px" }}
                  labelStyle={{ color: "#f1f5f9" }}
                />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Line
                  type="monotone"
                  dataKey="control"
                  name="Control"
                  stroke="#475569"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="variant"
                  name="Variant"
                  stroke="#6470f1"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Draft state */}
      {exp.status === "draft" && (
        <Card className="border-dashed border-ink-faint/30">
          <CardContent className="py-6 text-center">
            <p className="text-sm text-ink-faint">This experiment is in draft — no data yet.</p>
            <p className="text-xs text-ink-faint mt-1">Planned start: {exp.startDate}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
