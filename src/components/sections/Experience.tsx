import { experience } from "@/data/profile";
import { Card, CardContent } from "@/components/ui/Card";
import { SkillTag } from "@/components/ui/SkillTag";

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="mx-auto max-w-4xl">
        {/* Section header */}
        <div className="mb-12">
          <p className="text-brand-400 text-sm font-mono font-medium mb-2 tracking-wider uppercase">
            Work History
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-ink">Experience</h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-surface-border ml-[7px] hidden md:block" aria-hidden />

          <div className="space-y-8">
            {experience.map((job, idx) => (
              <div key={idx} className="md:pl-10 relative group">
                {/* Timeline dot */}
                <div
                  className="absolute left-0 top-5 w-3.5 h-3.5 rounded-full border-2 border-brand-600 bg-surface hidden md:block transition-colors group-hover:bg-brand-600"
                  aria-hidden
                />

                <Card hover className="transition-all duration-200">
                  <CardContent className="pt-5 pb-5">
                    {/* Header row */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-ink">{job.role}</h3>
                        <p className="text-brand-400 font-medium text-sm">
                          {job.company}
                          {job.clients.length > 0 && (
                            <span className="text-ink-faint font-normal ml-1.5">
                              · {job.clients.join(", ")}
                            </span>
                          )}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-xs text-ink-muted font-mono">{job.period}</p>
                        <p className="text-xs text-ink-faint">{job.location}</p>
                      </div>
                    </div>

                    {/* Bullets */}
                    <ul className="space-y-1.5 mb-4">
                      {job.bullets.map((b, i) => (
                        <li key={i} className="flex gap-2 text-sm text-ink-muted leading-relaxed">
                          <span className="text-brand-600 mt-0.5 shrink-0">▸</span>
                          {b}
                        </li>
                      ))}
                    </ul>

                    {/* Stack tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {job.stack.map((s) => (
                        <SkillTag key={s}>{s}</SkillTag>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
