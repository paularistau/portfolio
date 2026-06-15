import { profile } from "@/data/profile";

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-surface-card/30">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-brand-400 text-sm font-mono font-medium mb-2 tracking-wider uppercase">
          Get in touch
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">Contact</h2>
        <p className="text-ink-muted text-lg mb-10 max-w-xl mx-auto">
          I&apos;m open to Senior Frontend / Full-Stack roles in Europe and remote USD-paying positions.
          Let&apos;s talk.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-medium text-sm transition-all duration-150"
          >
            ✉️ {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-surface-border hover:border-brand-800 text-ink-muted hover:text-ink font-medium text-sm transition-all duration-150"
          >
            LinkedIn ↗
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-surface-border hover:border-brand-800 text-ink-muted hover:text-ink font-medium text-sm transition-all duration-150"
          >
            GitHub ↗
          </a>
        </div>
      </div>
    </section>
  );
}
