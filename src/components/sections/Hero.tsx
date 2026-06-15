import Link from "next/link";
import { profile } from "@/data/profile";
import { Badge } from "@/components/ui/Badge";

export function Hero() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 px-6 overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(100,112,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(100,112,241,1) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
        aria-hidden
      />

      {/* Glow blob */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.07] blur-3xl"
        style={{ background: "radial-gradient(circle, #6470f1, transparent)" }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-4xl w-full animate-slide-up">
        {/* Location badge */}
        <div className="flex items-center gap-2 mb-8">
          <Badge variant="brand">
            <span>📍</span> {profile.location} · {profile.citizenship}
          </Badge>
          <Badge variant="success">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
            Open to opportunities
          </Badge>
        </div>

        {/* Name */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
          <span className="text-ink">Hi, I&apos;m </span>
          <span className="gradient-brand">Paula Ristau</span>
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-2xl text-ink-muted font-light mb-6 max-w-3xl leading-relaxed">
          Senior Software Engineer building{" "}
          <span className="text-ink font-medium">experiment platforms</span>,{" "}
          <span className="text-ink font-medium">analytics dashboards</span>, and{" "}
          <span className="text-ink font-medium">scalable frontend architecture</span>{" "}
          in React & TypeScript.
        </p>

        {/* Highlight metrics */}
        <div className="flex flex-wrap gap-4 mb-10">
          {profile.highlights.map((h) => (
            <div
              key={h}
              className="flex items-center gap-2 text-sm text-ink-muted"
            >
              <span className="text-brand-400">▸</span> {h}
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#experience"
            className="px-6 py-3 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-medium text-sm transition-all duration-150 shadow-sm shadow-brand-950"
          >
            View my work
          </a>
          <Link
            href="/dashboard"
            className="px-6 py-3 rounded-lg border border-brand-800/60 hover:border-brand-600 hover:bg-brand-950 text-brand-300 font-medium text-sm transition-all duration-150"
          >
            Live A/B Testing Demo ↗
          </Link>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg border border-surface-border hover:border-brand-800 text-ink-muted hover:text-ink font-medium text-sm transition-all duration-150"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg border border-surface-border hover:border-brand-800 text-ink-muted hover:text-ink font-medium text-sm transition-all duration-150"
          >
            LinkedIn
          </a>
        </div>

        {/* Company logos */}
        <div className="mt-14">
          <p className="text-xs text-ink-faint font-mono uppercase tracking-widest mb-5">
            Companies I&apos;ve worked with
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            {[
              { name: "BMW Group",  style: "font-bold tracking-tight" },
              { name: "Wellhub",    style: "font-semibold tracking-wide" },
              { name: "Cyncly",     style: "font-semibold tracking-wider" },
              { name: "Kanastra",   style: "font-bold tracking-tight" },
              { name: "EVT IT",     style: "font-semibold tracking-widest" },
              { name: "Hero99",     style: "font-bold tracking-tight" },
              { name: "Enext",      style: "font-semibold italic" },
              { name: "Ummense",    style: "font-semibold tracking-wide" },
            ].map(({ name, style }) => (
              <span
                key={name}
                className={`text-ink-faint/50 hover:text-ink-muted text-sm transition-colors duration-200 select-none ${style}`}
              >
                {name}
              </span>
            ))}
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center">
          <a href="#experience" aria-label="Scroll to experience" className="text-ink-faint hover:text-ink-muted transition-colors animate-bounce">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 011.414 0L10 10.586l3.293-3.293a1 1 111.414 1.414l-4 4a1 1 01-1.414 0l-4-4a1 1 010-1.414z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
