import type { AgentName } from "@/types/agent";
import { Badge } from "@/components/ui/Badge";

type BadgeVariant = "brand" | "info" | "success" | "warning" | "outline" | "default";

const CONFIG: Record<AgentName, { label: string; variant: BadgeVariant; icon: string }> = {
  intake:       { label: "Intake",       variant: "brand",   icon: "🎬" },
  curator:      { label: "Curator",      variant: "info",    icon: "🎞️" },
  critic:       { label: "Critic",       variant: "warning", icon: "⭐" },
  personalizer: { label: "Personalizer", variant: "success", icon: "🎯" },
  presenter:    { label: "Presenter",    variant: "outline", icon: "🍿" },
};

export function AgentBadge({ agent }: { agent: AgentName }) {
  const { label, variant, icon } = CONFIG[agent] ?? { label: agent, variant: "default" as const, icon: "🤖" };
  return (
    <Badge variant={variant}>
      <span>{icon}</span> {label}
    </Badge>
  );
}
