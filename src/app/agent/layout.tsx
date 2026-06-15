import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Support Agent Pipeline — Paula Ristau",
  description:
    "Live demo of a LangGraph multi-agent system — submit a support ticket and watch it flow through triage, specialist, and escalation agents.",
};

export default function AgentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
