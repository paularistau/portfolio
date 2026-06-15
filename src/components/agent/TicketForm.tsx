"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

const EXAMPLES = [
  "Something dark and psychological from the 90s, no gore",
  "A feel-good French film I can watch with my mum",
  "Mind-bending sci-fi like Arrival but more recent",
  "A slow-burn thriller set outside the US, subtitles are fine",
  "Funny but with real heart — something that makes me cry-laugh",
];

export function TicketForm({
  onSubmit,
  loading,
}: {
  onSubmit: (message: string) => void;
  loading: boolean;
}) {
  const [message, setMessage] = useState("");

  return (
    <div className="flex flex-col gap-5">
      <div>
        <label htmlFor="movie-request" className="block text-sm font-medium text-ink mb-2">
          What are you in the mood for?
        </label>
        <textarea
          id="movie-request"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          placeholder="Describe the vibe, genre, era, language, things to avoid… be as specific or as vague as you like."
          className="w-full px-4 py-3 rounded-lg border border-surface-border bg-surface text-sm text-ink placeholder:text-ink-faint resize-none outline-none transition-colors duration-150 focus:border-brand-600 focus:ring-1 focus:ring-brand-600/30 font-sans"
        />
      </div>

      <div>
        <p className="text-[11px] text-ink-faint font-mono uppercase tracking-wider mb-2">
          Try an example
        </p>
        <div className="flex flex-col gap-1.5">
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              onClick={() => setMessage(ex)}
              className="text-left px-3 py-2 rounded-md border border-surface-border bg-surface-muted/30 text-xs text-ink-muted hover:text-ink hover:border-brand-800/60 hover:bg-surface-muted transition-all duration-150"
            >
              &ldquo;{ex}&rdquo;
            </button>
          ))}
        </div>
      </div>

      <Button
        onClick={() => message.trim() && onSubmit(message.trim())}
        disabled={loading || !message.trim()}
        size="lg"
        className="w-full justify-center"
      >
        {loading ? (
          <>
            <span className="inline-block w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
            Agents working…
          </>
        ) : (
          "Get recommendations →"
        )}
      </Button>
    </div>
  );
}
