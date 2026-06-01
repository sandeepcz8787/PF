"use client";

import Navbar from "@/components/layout/Navbar";
import About from "@/components/sections/About";
import Footer from "@/components/layout/Footer";
import SmoothCursor from "@/components/animations/SmoothCursor";
import { useSiteConfig } from "@/hooks/useSiteConfig";

export default function AboutPage() {
  const { data: config } = useSiteConfig();

  // Instant render: Create custom theme variables dynamically using seed fallbacks immediately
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
      <Navbar />
      <main style={{ minHeight: "100vh" }}>
        <About />
      </main>
      <Footer />
    </>
  );
}
