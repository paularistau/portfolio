import { Badge } from "@/components/ui/Badge";
import { DocSection, PreviewBox, CodeBlock, PropsTable, SectionDivider } from "../DocSection";

export function BadgeDocs() {
  return (
    <DocSection
      id="badge"
      title="Badge"
      description="Compact labels used to convey status, category, or metadata at a glance. Supports 7 semantic variants."
    >
      {/* All variants */}
      <PreviewBox>
        <Badge variant="default">Default</Badge>
        <Badge variant="brand">Brand</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="danger">Danger</Badge>
        <Badge variant="info">Info</Badge>
        <Badge variant="outline">Outline</Badge>
      </PreviewBox>
      <CodeBlock code={`<Badge variant="default">Default</Badge>
<Badge variant="brand">Brand</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="danger">Danger</Badge>
<Badge variant="info">Info</Badge>
<Badge variant="outline">Outline</Badge>`} />

      <SectionDivider label="with icons" />

      {/* With icons */}
      <PreviewBox>
        <Badge variant="success">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
          Running
        </Badge>
        <Badge variant="warning">⚠ Paused</Badge>
        <Badge variant="brand">📍 Barcelona, Spain</Badge>
        <Badge variant="info">✓ Statistically significant</Badge>
      </PreviewBox>
      <CodeBlock code={`<Badge variant="success">
  <span className="inline-block w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
  Running
</Badge>
<Badge variant="warning">⚠ Paused</Badge>
<Badge variant="brand">📍 Barcelona, Spain</Badge>`} />

      <PropsTable
        props={[
          { name: "variant",   type: '"default" | "brand" | "success" | "warning" | "danger" | "info" | "outline"', default: '"default"', description: "The visual style of the badge" },
          { name: "children",  type: "React.ReactNode", required: true, description: "Badge content — text, icons, or elements" },
          { name: "className", type: "string", description: "Additional Tailwind classes to merge" },
        ]}
      />
    </DocSection>
  );
}
