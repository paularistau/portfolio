import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Paula Ristau — Senior Software Engineer",
  description:
    "Senior Software Engineer specialising in React, TypeScript, A/B testing, and frontend architecture. 7 years building scalable, accessible web applications.",
  keywords: ["Senior Software Engineer", "React", "TypeScript", "A/B Testing", "Frontend Architecture", "Microfrontends"],
  authors: [{ name: "Paula Ristau" }],
  openGraph: {
    type: "website",
    title: "Paula Ristau — Senior Software Engineer",
    description: "Senior Software Engineer · React · A/B Testing · Accessibility",
    siteName: "Paula Ristau Portfolio",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
