import { Navbar }     from "@/components/layout/Navbar";
import { Hero }       from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { Skills }     from "@/components/sections/Skills";
import { Projects }   from "@/components/sections/Projects";
import { Contact }    from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-surface-border py-6 px-6 text-center">
        <p className="text-xs text-ink-faint">
          Built with Next.js · TypeScript · Tailwind CSS · Recharts ·{" "}
          <span className="text-brand-400">Paula Ristau {new Date().getFullYear()}</span>
        </p>
      </footer>
    </>
  );
}
