import { Button } from "@/components/ui/Button";
import { DocSection, PreviewBox, CodeBlock, PropsTable, SectionDivider } from "../DocSection";

export function ButtonDocs() {
  return (
    <DocSection
      id="button"
      title="Button"
      description="Interactive trigger element. Four semantic variants and three sizes, with built-in focus-visible and disabled states."
    >
      {/* Variants */}
      <PreviewBox>
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
      </PreviewBox>
      <CodeBlock code={`<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>`} />

      <SectionDivider label="sizes" />

      {/* Sizes */}
      <PreviewBox>
        <Button variant="primary" size="sm">Small</Button>
        <Button variant="primary" size="md">Medium</Button>
        <Button variant="primary" size="lg">Large</Button>
      </PreviewBox>
      <CodeBlock code={`<Button size="sm">Small</Button>
<Button size="md">Medium</Button>   {/* default */}
<Button size="lg">Large</Button>`} />

      <SectionDivider label="states" />

      {/* States */}
      <PreviewBox>
        <Button variant="primary" disabled>Disabled</Button>
        <Button variant="outline" disabled>Disabled outline</Button>
        <Button variant="primary">
          <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
            <path fillRule="evenodd" d="M10 3a1 1 011 1v5h5a1 1 110 2h-5v5a1 1 11-2 0v-5H4a1 1 110-2h5V4a1 1 011-1z" clipRule="evenodd" />
          </svg>
          With icon
        </Button>
      </PreviewBox>
      <CodeBlock code={`<Button disabled>Disabled</Button>

<Button variant="primary">
  <PlusIcon />
  With icon
</Button>`} />

      <PropsTable
        props={[
          { name: "variant",   type: '"primary" | "secondary" | "outline" | "ghost"', default: '"primary"', description: "Visual style of the button" },
          { name: "size",      type: '"sm" | "md" | "lg"',                            default: '"md"',      description: "Controls padding and font size" },
          { name: "disabled",  type: "boolean",                                        default: "false",     description: "Disables interaction and reduces opacity" },
          { name: "children",  type: "React.ReactNode",                                required: true,       description: "Button content — text and/or icons" },
          { name: "className", type: "string",                                                               description: "Additional Tailwind classes" },
          { name: "...rest",   type: "ButtonHTMLAttributes<HTMLButtonElement>",                              description: "All native button attributes (onClick, type, etc.)" },
        ]}
      />
    </DocSection>
  );
}
