import { experiments } from "@/data/experiments";
import { Card, CardContent } from "@/components/ui/Card";

export function StatsBar() {
  const total     = experiments.length;
  const running   = experiments.filter((e) => e.status === "running").length;
  const completed = experiments.filter((e) => e.status === "completed").length;
  const paused    = experiments.filter((e) => e.status === "paused").length;

  const stats = [
    { label: "Total",      value: total,     color: "text-ink" },
    { label: "Running",    value: running,   color: "text-success" },
    { label: "Completed",  value: completed, color: "text-info" },
    { label: "Paused",     value: paused,    color: "text-warning" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 border-b border-surface-border">
      {stats.map((s) => (
        <Card key={s.label}>
          <CardContent className="py-3 px-4">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-ink-faint mt-0.5">{s.label} experiments</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
