import { Badge } from "@/components/ui/Badge";

type BadgeVariant = "success" | "danger" | "warning" | "brand" | "outline" | "default";

const STATUS_VARIANTS: Record<string, BadgeVariant> = {
  resolved:    "success",
  escalated:   "danger",
  in_progress: "warning",
  open:        "brand",
};

const PRIORITY_VARIANTS: Record<string, BadgeVariant> = {
  low:    "success",
  medium: "warning",
  high:   "warning",
  urgent: "danger",
};

export function StatusChip({ label, type }: { label: string; type: "status" | "priority" | "category" }) {
  const variant: BadgeVariant =
    type === "status"   ? (STATUS_VARIANTS[label]   ?? "default") :
    type === "priority" ? (PRIORITY_VARIANTS[label] ?? "default") :
    "outline";

  return (
    <Badge variant={variant} className="capitalize">
      {label.replace("_", " ")}
    </Badge>
  );
}
