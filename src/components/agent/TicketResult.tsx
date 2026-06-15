import type { MovieResult } from "@/types/agent";
import { AgentTimeline } from "./AgentTimeline";
import { AgentBadge } from "./AgentBadge";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { SkillTag } from "@/components/ui/SkillTag";

export function TicketResult({
  result,
  onReset,
}: {
  result: MovieResult;
  onReset: () => void;
}) {
  const { preferences, recommendations, agents_involved, messages, closing, request_id } = result;

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] text-ink-faint font-mono mb-2">Request #{request_id}</p>
          <div className="flex flex-wrap gap-2 mb-3">
            {preferences.genres?.map((g) => <Badge key={g} variant="brand">{g}</Badge>)}
            {preferences.mood && <Badge variant="outline">{preferences.mood}</Badge>}
            {preferences.era && preferences.era !== "any" && <Badge variant="outline">{preferences.era}</Badge>}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {agents_involved.map((a) => <AgentBadge key={a} agent={a} />)}
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={onReset} className="shrink-0">
          New request
        </Button>
      </div>

      {/* Movie cards */}
      {recommendations.length > 0 && (
        <div className="space-y-3">
          <p className="text-[11px] text-ink-faint font-mono uppercase tracking-wider">
            Your picks
          </p>
          {recommendations.map((movie, i) => (
            <Card key={movie.title} className={i === 0 ? "border-brand-800/60 glow" : ""}>
              <CardContent className="py-4">
                <div className="flex items-start gap-3">
                  {/* Rank */}
                  <span className={`text-2xl font-bold shrink-0 w-7 ${i === 0 ? "text-brand-400" : "text-ink-faint"}`}>
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2 flex-wrap mb-1">
                      <h3 className="text-base font-semibold text-ink">{movie.title}</h3>
                      <span className="text-xs text-ink-faint font-mono">{movie.year}</span>
                      {i === 0 && <Badge variant="warning">Top pick</Badge>}
                    </div>
                    <p className="text-xs text-ink-faint mb-2">dir. {movie.director}</p>
                    <p className="text-sm text-ink-muted leading-relaxed mb-3">{movie.why_it_matches}</p>
                    <div className="flex flex-wrap items-center gap-2">
                      {movie.genre_tags?.map((tag) => <SkillTag key={tag}>{tag}</SkillTag>)}
                      {movie.streaming_note && (
                        <span className="text-[11px] text-ink-faint ml-auto font-mono">{movie.streaming_note}</span>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Closing message */}
      {closing && (
        <div className="rounded-xl border border-brand-800/40 bg-brand-950/40 px-5 py-4">
          <p className="text-sm text-brand-300 leading-relaxed">🍿 {closing}</p>
        </div>
      )}

      {/* Agent pipeline */}
      <Card>
        <CardHeader>
          <h3 className="text-sm font-semibold text-ink">Agent pipeline</h3>
        </CardHeader>
        <CardContent className="py-4">
          <AgentTimeline messages={messages} />
        </CardContent>
      </Card>
    </div>
  );
}
