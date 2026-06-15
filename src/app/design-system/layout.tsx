import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design System — Paula Ristau",
  description: "Component library documentation: live examples, props, and usage code for the portfolio design system.",
};

export default function DesignSystemLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
