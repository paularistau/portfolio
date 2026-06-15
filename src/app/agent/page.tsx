"use client";

import Link from "next/link";
import { useMovieRecommendation } from "@/hooks/useSubmitTicket";
import { TicketForm } from "@/components/agent/TicketForm";
import { TicketResult } from "@/components/agent/TicketResult";
import { Badge } from "@/components/ui/Badge";
import { SkillTag } from "@/components/ui/SkillTag";
import { Card, CardContent } from "@/components/ui/Card";

const PIPELINE = [
  { agent: "intake",       icon: "🎬", label: "Intake",       desc: "Parses mood, genre, era, language" },
  { agent: "curator",      icon: "🎞️",  label: "Curator",      desc: "Generates 8 candidate films" },
  { agent: "critic",       icon: "⭐", label: "Critic",       desc: "Scores each candidate for fit" },
  { agent: "personalizer", icon: "🎯", label: "Personalizer", desc: "Tailors reasoning to your request" },
  { agent: "presenter",    icon: "🍿", label: "Presenter",    desc: "Writes the closing summary" },
];

export default function AgentPage() {
  const { submit, loading, result, error, reset } = useMovieRecommendation();

  return (
    <div className="min-h-screen bg-surface">
      {/* Top bar */}
      <header className="border-b border-surface-border bg-surface-card px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-xs text-ink-faint hover:text-ink transition-colors font-mono">
            ← back to portfolio
          </Link>
          <span className="text-surface-border">|</span>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-warning animate-pulse" />
            <span className="text-sm font-semibold text-ink">Movie Recommender</span>
            <span className="text-xs text-ink-faint bg-surface-muted px-2 py-0.5 rounded font-mono">multi-agent</span>
          </div>
        </div>
        <a
          href="https://linkedin.com/in/paularistausouza"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-brand-400 hover:text-brand-300 transition-colors hidden md:block"
        >
          Paula Ristau
        </a>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        {/* Hero */}
        <div className="text-center mb-10">
          <Badge variant="brand" className="mb-4">
            🤖 LangGraph · 5-Agent Pipeline
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold text-ink mb-3">
            Movie Recommendation Agent
          </h1>
          <p className="text-ink-muted text-base max-w-xl mx-auto leading-relaxed">
            Describe what you&apos;re in the mood for. Five specialised agents collaborate to find your perfect film.
          </p>
        </div>

        {/* Pipeline diagram */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-1 mb-10 overflow-x-auto pb-2">
          {PIPELINE.map((step, i) => (
            <div key={step.agent} className="flex items-center gap-1">
              <Card className="w-28 shrink-0">
                <CardContent className="py-3 px-2 text-center">
                  <div className="text-xl mb-1">{step.icon}</div>
                  <p className="text-xs font-semibold text-ink leading-tight">{step.label}</p>
                  <p className="text-[10px] text-ink-faint mt-0.5 leading-snug hidden sm:block">{step.desc}</p>
                </CardContent>
              </Card>
              {i < PIPELINE.length - 1 && (
                <span className="text-ink-faint text-sm shrink-0 hidden sm:block">→</span>
              )}
            </div>
          ))}
        </div>

        {/* Main interaction card */}
        <div className="max-w-2xl mx-auto">
          <Card className="border-surface-border">
            <CardContent className="py-6">
              {result ? (
                <TicketResult result={result} onReset={reset} />
              ) : (
                <>
                  <TicketForm onSubmit={submit} loading={loading} />
                  {error && (
                    <div className="mt-4 rounded-lg border border-danger/20 bg-danger/5 px-4 py-3 text-sm text-danger">
                      {error.includes("fetch") || error.includes("network") || error.includes("Failed")
                        ? "⚠ Backend unreachable. Start the FastAPI server — see setup instructions below."
                        : error}
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>

          {/* Setup note */}
          {!result && (
            <div className="mt-6 rounded-xl border border-surface-border bg-surface-card px-5 py-4">
              <p className="text-xs font-mono text-ink-faint uppercase tracking-wider mb-2">
                Running locally
              </p>
              <div className="rounded-md bg-surface border border-surface-border p-3 font-mono text-xs text-brand-300 space-y-1">
                <div><span className="text-ink-faint"># from support-agent/backend/</span></div>
                <div>source .venv/bin/activate</div>
                <div>uvicorn main:app --reload</div>
                <div className="mt-2"><span className="text-ink-faint"># portfolio/.env.local</span></div>
                <div>NEXT_PUBLIC_API_URL=http://localhost:8000</div>
              </div>
            </div>
          )}
        </div>

        {/* Stack */}
        <div className="text-center mt-12">
          <p className="text-[11px] text-ink-faint font-mono uppercase tracking-widest mb-3">Built with</p>
          <div className="flex flex-wrap justify-center gap-2">
            {["LangGraph", "LangChain", "Claude Haiku", "FastAPI", "Python", "React", "TypeScript", "Next.js"].map((t) => (
              <SkillTag key={t}>{t}</SkillTag>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
