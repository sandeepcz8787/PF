"use client";

import { ArrowUpRight } from "lucide-react";
import MagneticButton from "@/components/animations/MagneticButton";
import RevealOnScroll from "@/components/animations/RevealOnScroll";
import { motion } from "framer-motion";
import { useHero } from "@/hooks/useHero";

export default function Footer() {
  const { data: hero } = useHero();
  const name = hero?.name === "Tammy" ? "Taamannae" : (hero?.name ?? "Sandeep Chavhan");

  return (
    <RevealOnScroll>
      <footer
        style={{
          borderTop: "1px solid var(--color-border)",
          background: "#000000",
          paddingBlock: "1.25rem",
        }}
      >
        <div className="container-tight">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "1.5rem",
            }}
          >
            <div>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                style={{
                  fontSize: "0.875rem",
                  color: "rgba(255, 255, 255, 0.6)",
                  margin: 0
                }}
              >
                © {new Date().getFullYear()} {name}. Crafted with care.
              </motion.p>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              {[
                { href: "https://github.com/sandeepchavhan", label: "GitHub", svg: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg> },
                { href: "https://linkedin.com/in/sandeepchavhan", label: "LinkedIn", svg: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg> },
                { href: "https://twitter.com/sandeepchavhan", label: "Twitter", svg: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg> },
              ].map(({ href, label, svg }, i) => (
                <MagneticButton
                  key={label}
                  as="a"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  strength={0.35}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "2.25rem",
                    height: "2.25rem",
                    borderRadius: "10px",
                    background: "rgba(255, 255, 255, 0.08)",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    color: "#ffffff",
                    transition: "all 0.2s ease",
                  }}
                >
                  {svg}
                </MagneticButton>
              ))}
              <motion.a
                href="mailto:sandeep@example.com"
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2 }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.375rem",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  color: "#ffffff",
                  textDecoration: "none",
                }}
              >
                Let&apos;s talk <ArrowUpRight size={14} style={{ color: "var(--color-accent)" }} />
              </motion.a>
            </div>
          </div>
        </div>
      </footer>
    </RevealOnScroll>
  );
}
