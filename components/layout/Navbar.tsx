"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useHero } from "@/hooks/useHero";
import { useSiteConfig, type SiteConfig } from "@/hooks/useSiteConfig";
import type { HeroSection } from "@/types";

const navLinks = [
  { label: "Work", href: "/" },
  { label: "About", href: "/about" },
  { label: "Resume", href: "#" },
];

interface NavbarProps {
  initialHero?: HeroSection | null;
  initialConfig?: SiteConfig | null;
}

export default function Navbar({ initialHero, initialConfig }: NavbarProps = {}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { data: hero } = useHero(initialHero);
  const { data: config } = useSiteConfig(initialConfig);
  const [activeTab, setActiveTab] = useState("Work");
  const [scrolled, setScrolled] = useState(false);

  const { scrollY } = useScroll();

  // Track scroll for glassmorphism intensity
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  const theme = config?.theme ?? "beige";

  // Determine active tab based on pathname
  useEffect(() => {
    if (pathname === "/about") {
      setActiveTab("About");
    } else {
      setActiveTab("Work");
    }
  }, [pathname]);

  const resumeLink = hero?.resumeUrl ?? "#";

  // Dynamic header styles based on theme and scroll state
  let headerBg = scrolled ? "rgba(241, 241, 238, 0.45)" : "rgba(241, 241, 238, 0.15)";
  let borderBottomColor = scrolled ? "rgba(0, 0, 0, 0.08)" : "rgba(0, 0, 0, 0.03)";

  if (theme === "dark") {
    headerBg = scrolled ? "rgba(18, 18, 18, 0.45)" : "rgba(18, 18, 18, 0.15)";
    borderBottomColor = scrolled ? "rgba(255, 255, 255, 0.08)" : "rgba(255, 255, 255, 0.03)";
  } else if (theme === "glassmorphism") {
    headerBg = scrolled ? "rgba(255, 255, 255, 0.3)" : "rgba(255, 255, 255, 0.15)";
    borderBottomColor = scrolled ? "rgba(0, 0, 0, 0.06)" : "rgba(0, 0, 0, 0.02)";
  } else if (theme === "monochrome") {
    headerBg = scrolled ? "rgba(255, 255, 255, 0.45)" : "rgba(255, 255, 255, 0.15)";
    borderBottomColor = scrolled ? "rgba(0, 0, 0, 0.08)" : "rgba(0, 0, 0, 0.03)";
  }

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: "1rem clamp(1rem, 4vw, 3rem)",
          background: headerBg,
          backdropFilter: "blur(24px) saturate(180%)",
          WebkitBackdropFilter: "blur(24px) saturate(180%)",
          borderBottom: borderBottomColor,
          boxShadow: scrolled
            ? "0 4px 30px rgba(0, 0, 0, 0.04)"
            : "none",
          transition: "background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease",
        }}
      >


        <div
          style={{
            maxWidth: "1376px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Custom Connected Monogram Logo with rotate-in */}
          <motion.div
            initial={{ rotate: -180, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <Link
              href="/"
              style={{
                width: "36px",
                height: "36px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "transform 0.3s ease",
              }}
              className="logo-circle"
            >
              <Image 
                src={config?.logoUrl || "/logo-new.png"} 
                alt="SC" 
                width={36} 
                height={36} 
                style={{ objectFit: "contain" }}
                priority
              />
            </Link>
          </motion.div>

          {/* Desktop Capsule Navigation */}
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{
              display: "flex",
              alignItems: "center",
              background: "rgba(0, 0, 0, 0.05)",
              padding: "4px",
              borderRadius: "40px",
              gap: "2px",
              position: "relative"
            }}
            className="hidden-mobile"
          >
            {navLinks.map((link, i) => {
              const label = link.label;
              const isResume = label === "Resume";
              const href = isResume ? resumeLink : link.href;
              const isActive = activeTab === label;

              return (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + i * 0.08 }}
                >
                  <Link
                    href={href}
                    target={isResume ? "_blank" : undefined}
                    onClick={() => !isResume && setActiveTab(label)}
                    style={{
                      padding: "0.5rem 1.25rem",
                      borderRadius: "40px",
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      color: isActive 
                        ? "var(--color-text-primary)" 
                        : "var(--color-text-secondary)",
                      textDecoration: "none",
                      position: "relative",
                      transition: "color 0.2s ease",
                      display: "block",
                    }}
                  >
                    {/* Framer Motion Sliding White Bubble */}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavBubble"
                        style={{
                          position: "absolute",
                          inset: 0,
                          backgroundColor: theme === "dark"
                            ? "rgba(255, 255, 255, 0.12)"
                            : "rgba(0, 0, 0, 0.08)",
                          borderRadius: "40px",
                          zIndex: -1,
                        }}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    {label}
                  </Link>
                </motion.div>
              );
            })}
          </motion.nav>

          {/* Right Mobile Toggle Button */}
          <div style={{ display: "none" }} className="show-mobile">
            <motion.button
              id="mobile-menu-btn"
              onClick={() => setMobileOpen(!mobileOpen)}
              whileTap={{ scale: 0.95 }}
              style={{
                background: theme === "dark" ? "rgba(255, 255, 255, 0.04)" : "rgba(0, 0, 0, 0.04)",
                border: theme === "dark" ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid rgba(0, 0, 0, 0.08)",
                borderRadius: "100px",
                padding: "0.5rem 0.75rem",
                color: "var(--color-text-primary)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "0.25rem",
                fontSize: "0.875rem",
                fontWeight: 600
              }}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {mobileOpen ? (
                  <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <X size={16} />
                  </motion.span>
                ) : (
                  <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Menu size={16} />
                  </motion.span>
                )}
              </AnimatePresence>
              Menu
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.25, 0.4, 0.25, 1] }}
            style={{
              position: "fixed",
              top: "5rem",
              left: "1rem",
              right: "1rem",
              zIndex: 49,
              background: theme === "dark"
                ? "rgba(18, 18, 18, 0.98)"
                : "rgba(241, 241, 238, 0.98)",
              backdropFilter: "blur(20px)",
              border: theme === "dark"
                ? "1px solid rgba(255, 255, 255, 0.08)"
                : "1px solid rgba(0, 0, 0, 0.08)",
              borderRadius: "20px",
              padding: "1rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.25rem",
              boxShadow: "var(--shadow-lg)"
            }}
          >
            {navLinks.map((link, i) => {
              const label = link.label;
              const isResume = label === "Resume";
              const href = isResume ? resumeLink : link.href;

              return (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.08 }}
                >
                  <Link
                    href={href}
                    target={isResume ? "_blank" : undefined}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      padding: "0.75rem 1rem",
                      borderRadius: "12px",
                      fontSize: "0.9375rem",
                      fontWeight: 600,
                      color: "var(--color-text-primary)",
                      textDecoration: "none",
                      display: "block",
                      transition: "background 0.2s ease",
                    }}
                    className="admin-sidebar-item"
                  >
                    {label}
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>



      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </>
  );
}
