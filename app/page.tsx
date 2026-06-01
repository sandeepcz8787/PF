import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Footer from "@/components/layout/Footer";
import SmoothCursor from "@/components/animations/SmoothCursor";
import { prisma } from "@/lib/prisma";

export default async function HomePage() {
  // Query data on the server directly from SQLite database
  const config = await prisma.siteConfig.findUnique({ where: { id: "site-config" } });
  const hero = await prisma.heroSection.findFirst();
  const skills = await prisma.skill.findMany({ orderBy: { order: "asc" } });

  // Instant render: Create custom theme variables dynamically using server parameters
  const accent = config?.accentColor ?? "#000000";
  const theme = config?.theme ?? "beige";

  // Decide background and text colors based on theme
  let bg = "#f1f1ee";
  let bgSecondary = "#e2e2de";
  let text = "#000000";
  let textSecondary = "rgba(0, 0, 0, 0.65)";
  let border = "rgba(0, 0, 0, 0.12)";

  if (theme === "dark") {
    bg = "#121212";
    bgSecondary = "#1e1e1e";
    text = "#ffffff";
    textSecondary = "rgba(255, 255, 255, 0.65)";
    border = "rgba(255, 255, 255, 0.12)";
  } else if (theme === "glassmorphism") {
    bg = "#f3f3f0";
    bgSecondary = "rgba(255, 255, 255, 0.4)";
    text = "#1a1a19";
    textSecondary = "rgba(26, 26, 25, 0.7)";
    border = "rgba(0, 0, 0, 0.08)";
  } else if (theme === "monochrome") {
    bg = "#ffffff";
    bgSecondary = "#f5f5f5";
    text = "#000000";
    textSecondary = "#666666";
    border = "#e5e5e5";
  }

  // Fallbacks for standard layout toggles
  const isHeroEnabled = config ? config.heroEnabled : true;
  const isProjectsEnabled = config ? config.projectsEnabled : true;
  const isSkillsEnabled = config ? config.skillsEnabled : true;

  // Serialize the date and properties to plain object safely for next.js prop boundary passing
  const serializedConfig = config ? {
    ...config,
    updatedAt: config.updatedAt.toISOString(),
  } : null;

  const serializedHero = hero ? {
    ...hero,
    updatedAt: hero.updatedAt.toISOString(),
  } : null;

  return (
    <>
      <style>{`
        :root {
          --color-bg: ${bg} !important;
          --color-bg-secondary: ${bgSecondary} !important;
          --color-text-primary: ${text} !important;
          --color-text-secondary: ${textSecondary} !important;
          --color-border: ${border} !important;
          --color-accent: ${accent} !important;
          --font-sans: ${config?.fontSans ? `'${config.fontSans}', system-ui, sans-serif` : '"Inter", system-ui, sans-serif'} !important;
          --font-display: ${config?.fontDisplay ? `'${config.fontDisplay}', system-ui, sans-serif` : '"Manrope", system-ui, sans-serif'} !important;
        }
        body {
          background-color: var(--color-bg) !important;
          color: var(--color-text-primary) !important;
          font-family: var(--font-sans) !important;
          transition: background-color 0.5s cubic-bezier(0.25, 1, 0.5, 1), color 0.5s cubic-bezier(0.25, 1, 0.5, 1), border-color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
        }
      `}</style>
      <SmoothCursor />
      <Navbar initialHero={serializedHero} initialConfig={serializedConfig} />
      <main style={{ minHeight: "100vh" }}>
        {isHeroEnabled && <Hero initialHero={serializedHero} />}
        {isSkillsEnabled && <Skills initialSkills={skills} />}
        {isProjectsEnabled && <Projects />}
      </main>
      <Footer />
    </>
  );
}
