import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DocSection, PreviewBox, CodeBlock, PropsTable, SectionDivider } from "../DocSection";

export function CardDocs() {
  return (
    <DocSection
      id="card"
      title="Card"
      description="Surfaced container with consistent border, background, and radius. Composed of Card, CardHeader, CardContent, and CardFooter sub-components."
    >
      {/* Basic */}
      <PreviewBox className="items-start">
        <Card className="w-72">
          <CardHeader>
            <h3 className="text-sm font-semibold text-ink">Experiment Title</h3>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-ink-muted">Card content goes here. Use CardHeader, CardContent, and CardFooter as needed.</p>
          </CardContent>
          <CardFooter className="flex justify-between items-center">
            <Badge variant="success">Running</Badge>
            <Button size="sm" variant="ghost">View →</Button>
          </CardFooter>
        </Card>
      </PreviewBox>
      <CodeBlock code={`<Card>
  <CardHeader>
    <h3>Experiment Title</h3>
  </CardHeader>
  <CardContent>
    Card content goes here.
  </CardContent>
  <CardFooter className="flex justify-between items-center">
    <Badge variant="success">Running</Badge>
    <Button size="sm" variant="ghost">View →</Button>
  </CardFooter>
</Card>`} />

      <SectionDivider label="hover variant" />

      {/* Hover */}
      <PreviewBox className="items-start">
        <Card hover className="w-72 cursor-pointer">
          <CardContent className="py-5">
            <p className="text-sm font-medium text-ink mb-1">Hoverable card</p>
            <p className="text-xs text-ink-muted">Pass <code className="font-mono text-brand-300">hover</code> prop to enable border glow and shadow on hover.</p>
          </CardContent>
        </Card>
        <Card className="w-72 border-brand-800/60 glow">
          <CardContent className="py-5">
            <p className="text-sm font-medium text-ink mb-1">Featured card</p>
            <p className="text-xs text-ink-muted">Use <code className="font-mono text-brand-300">border-brand-800/60 glow</code> for highlighted cards.</p>
          </CardContent>
        </Card>
      </PreviewBox>
      <CodeBlock code={`{/* Hover state */}
<Card hover>
  <CardContent>Hoverable card</CardContent>
</Card>

{/* Featured / highlighted */}
<Card className="border-brand-800/60 glow">
  <CardContent>Featured card</CardContent>
</Card>`} />

      <PropsTable
        props={[
          { name: "hover",     type: "boolean",       default: "false",       description: "Enables border glow and shadow on hover" },
          { name: "children",  type: "React.ReactNode", required: true,        description: "Card content — typically sub-components" },
          { name: "className", type: "string",                                  description: "Additional Tailwind classes merged with twMerge" },
        ]}
      />

      <div className="mt-4 rounded-xl border border-surface-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-surface-border bg-surface-muted">
              <th className="py-2.5 px-4 text-left text-xs font-semibold text-ink-muted">Sub-component</th>
              <th className="py-2.5 px-4 text-left text-xs font-semibold text-ink-muted">Description</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Card",        "Root container. Applies border, radius, and background."],
              ["CardHeader",  "Top area with a bottom border separator."],
              ["CardContent", "Main content area. Default horizontal padding px-6."],
              ["CardFooter",  "Bottom area with a top border separator."],
            ].map(([name, desc], i) => (
              <tr key={name} className={i % 2 === 0 ? "" : "bg-surface-muted/30"}>
                <td className="py-2.5 px-4 font-mono text-xs text-brand-300">{name}</td>
                <td className="py-2.5 px-4 text-xs text-ink-muted">{desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DocSection>
  );
}
