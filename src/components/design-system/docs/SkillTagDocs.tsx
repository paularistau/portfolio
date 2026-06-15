import { SkillTag } from "@/components/ui/SkillTag";
import { DocSection, PreviewBox, CodeBlock, PropsTable, SectionDivider } from "../DocSection";

const exampleSkills = ["React", "TypeScript", "Next.js", "GraphQL", "A/B Testing", "GrowthBook", "Recharts", "WCAG 2.1"];

export function SkillTagDocs() {
  return (
    <DocSection
      id="skilltag"
      title="SkillTag"
      description="Monospaced label for technical skills and stack tags. Uses brand-tinted colors to reinforce the coding context."
    >
      {/* Basic */}
      <PreviewBox>
        {exampleSkills.map((s) => <SkillTag key={s}>{s}</SkillTag>)}
      </PreviewBox>
      <CodeBlock code={`<SkillTag>React</SkillTag>
<SkillTag>TypeScript</SkillTag>
<SkillTag>Next.js</SkillTag>
<SkillTag>A/B Testing</SkillTag>`} />

      <SectionDivider label="in context" />

      {/* In context — a card */}
      <PreviewBox className="items-start">
        <div className="w-full max-w-sm rounded-xl border border-surface-border bg-surface-card p-4">
          <p className="text-xs text-ink-faint font-mono mb-1">Wellhub · Apr 2024 – Jun 2025</p>
          <h3 className="text-sm font-semibold text-ink mb-3">Senior Software Engineer</h3>
          <div className="flex flex-wrap gap-1.5">
            {["React", "GrowthBook", "Recharts", "React Query", "Zustand", "Microfrontends"].map((s) => (
              <SkillTag key={s}>{s}</SkillTag>
            ))}
          </div>
        </div>
      </PreviewBox>
      <CodeBlock code={`<div className="flex flex-wrap gap-1.5">
  {stack.map((skill) => (
    <SkillTag key={skill}>{skill}</SkillTag>
  ))}
</div>`} />

      <PropsTable
        props={[
          { name: "children",  type: "React.ReactNode", required: true, description: "Tag content — typically a skill name string" },
          { name: "className", type: "string",                           description: "Additional Tailwind classes merged with twMerge" },
        ]}
      />
    </DocSection>
  );
}
