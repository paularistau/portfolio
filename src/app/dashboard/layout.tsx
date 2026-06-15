import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "A/B Testing Dashboard — Paula Ristau",
  description:
    "Live demo of an experiment management platform showcasing A/B testing, feature flags, audience segmentation, and results visualization.",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
