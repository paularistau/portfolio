import type { AgentMessage } from "@/types/agent";
import { AgentBadge } from "./AgentBadge";

export function AgentTimeline({ messages }: { messages: AgentMessage[] }) {
  return (
    <div className="flex flex-col">
      {messages.map((msg, i) => (
        <div key={i} className="flex gap-4 items-start">
          {/* Spine */}
          <div className="flex flex-col items-center shrink-0 pt-1">
            <div className="w-2.5 h-2.5 rounded-full bg-brand-600 ring-2 ring-brand-950 shrink-0" />
            {i < messages.length - 1 && (
              <div className="w-px flex-1 bg-surface-border mt-1 mb-1 min-h-[24px]" />
            )}
          </div>
          {/* Card */}
          <div className={`flex-1 rounded-lg border border-surface-border bg-surface-muted/40 px-4 py-3 ${i < messages.length - 1 ? "mb-3" : ""}`}>
            <div className="mb-2">
              <AgentBadge agent={msg.agent} />
            </div>
            <p className="text-sm text-ink-muted leading-relaxed m-0">{msg.content}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
