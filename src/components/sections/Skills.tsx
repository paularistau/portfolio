import { skills } from "@/data/profile";
import { Card, CardContent } from "@/components/ui/Card";
import { SkillTag } from "@/components/ui/SkillTag";

const categoryIcons: Record<string, string> = {
  "Core Frontend":     "⚛️",
  "State & Data":      "🔄",
  "Experimentation":   "🧪",
  "Data Visualization":"📊",
  "Architecture":      "🏗️",
  "Quality & DevOps":  "⚙️",
  "Accessibility":     "♿",
  "Backend & DB":      "🗄️",
};

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-surface-card/30">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-12">
          <p className="text-brand-400 text-sm font-mono font-medium mb-2 tracking-wider uppercase">
            Technical Stack
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-ink">Skills</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {(Object.entries(skills) as [string, readonly string[]][]).map(([category, items]) => (
            <Card key={category} hover>
              <CardContent className="py-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg" role="img" aria-label={category}>
                    {categoryIcons[category] ?? "🔧"}
                  </span>
                  <h3 className="text-sm font-semibold text-ink">{category}</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((skill) => (
                    <SkillTag key={skill}>{skill}</SkillTag>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
