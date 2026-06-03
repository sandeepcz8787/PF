"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { Mail } from "lucide-react";
import { useHero } from "@/hooks/useHero";
import { useRealtimeHero } from "@/hooks/useRealtime";
import { useRef, useState } from "react";
import TextReveal from "@/components/animations/TextReveal";
import MagneticButton from "@/components/animations/MagneticButton";
import { FloatingOrb } from "@/components/animations/ParallaxSection";
import AntigravityText from "@/components/animations/AntigravityText";
import type { HeroSection } from "@/types";

// X (Twitter) Icon Component
function XIcon({ size = 16 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}

// LinkedIn Icon Component
function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect width="4" height="12" x="2" y="9"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

interface HeroProps {
  initialHero?: HeroSection | null;
}

export default function Hero({ initialHero }: HeroProps) {
  useRealtimeHero();
  const { data: hero } = useHero(initialHero);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const name = hero?.name ?? "Sandeep";
  const tagline = hero?.tagline ?? "I've climbed an active volcano";

  const title = hero?.title ?? "UIUX Designer @ EOV";
  const description = hero?.description ?? "I design and build clean, intuitive, and visually engaging digital products with a strong focus on user experience, modern interfaces, and frontend execution";
  const avatarUrl = hero?.avatarUrl ?? "/sandeep_avatar.png";

  return (
    <section 
      id="hero"
      ref={sectionRef}
      style={{ 
        minHeight: "auto", 
        display: "flex", 
        alignItems: "center", 
        position: "relative", 
        paddingTop: "7.5rem", 
        paddingBottom: "1.5rem",
        background: "var(--color-bg)",
        overflow: "hidden",
      }}
    >
      {/* Parallax Decorative Orbs */}
      <FloatingOrb color="rgba(0, 0, 0, 0.04)" size={500} top="-15%" right="-10%" speed={-0.2} />
      <FloatingOrb color="rgba(0, 0, 0, 0.02)" size={350} bottom="-10%" left="-5%" speed={-0.35} />

      {/* Animated grid dots background */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.4,
          y: parallaxY,
          backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Sprocket Clip Path Definition */}
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <clipPath id="sprocket-clip" clipPathUnits="objectBoundingBox">
            <rect x="0.05" y="0.05" width="0.9" height="0.9" rx="0.25" ry="0.25" transform="rotate(0 0.5 0.5)" />
            <rect x="0.05" y="0.05" width="0.9" height="0.9" rx="0.25" ry="0.25" transform="rotate(30 0.5 0.5)" />
            <rect x="0.05" y="0.05" width="0.9" height="0.9" rx="0.25" ry="0.25" transform="rotate(60 0.5 0.5)" />
          </clipPath>
        </defs>
      </svg>

      <motion.div className="container-tight" style={{ y: parallaxY, opacity, position: "relative", zIndex: 1 }}>
        <div 
          style={{ 
            display: "grid", 
            gridTemplateColumns: "1.2fr 1px 0.8fr", 
            gap: "4.5rem", 
            alignItems: "start" 
          }} 
          className="hero-grid"
        >
          {/* LEFT PANEL */}
          <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {/* Fuzzy Smudge Spray Paint Name Title with Liquid Distortion */}
              <AntigravityText
                as="h1"
                text={`Hello, I'm ${name}`}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "clamp(2.5rem, 5.5vw, 4.4rem)",
                  fontWeight: 800,
                  color: "#1c1c1a",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.1,
                  textShadow: "0 0 1px rgba(0,0,0,0.8), 0 0 4px rgba(0,0,0,0.15)",
                }}
              />

              {/* Tagline: Word-by-word Bouncy 3D Reveal with Liquid Hover Distortion */}
              <AntigravityText
                as="h2"
                text={tagline}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "clamp(2.5rem, 5vw, 4.4rem)",
                  fontWeight: 700,
                  color: "rgba(0, 0, 0, 0.52)",
                  letterSpacing: "-0.04em",
                  lineHeight: 1.05,
                  marginTop: "0.5rem",
                  marginBottom: "2.5rem",
                }}
              />

              {/* Side-by-Side Metadata Row */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "4rem", marginTop: "1rem" }}>
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}
                >
                  <div 
                    style={{ 
                      fontSize: "0.75rem", 
                      fontWeight: 700, 
                      textTransform: "uppercase", 
                      letterSpacing: "0.05em",
                      color: "#000000" 
                    }}
                  >
                    Currently
                  </div>
                  <div 
                    style={{ 
                      fontSize: "1.1rem", 
                      fontWeight: 500, 
                      color: "rgba(0, 0, 0, 0.55)" 
                    }}
                  >
                    {title}
                  </div>
                </motion.div>

                {/* Previously at hidden as per user request */}
                {/* 
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}
                >
                  <div 
                    style={{ 
                      fontSize: "0.75rem", 
                      fontWeight: 700, 
                      textTransform: "uppercase", 
                      letterSpacing: "0.05em",
                      color: "#000000" 
                    }}
                  >
                    Previously at
                  </div>
                  <div 
                    style={{ 
                      fontSize: "1.1rem", 
                      fontWeight: 500, 
                      color: "rgba(0, 0, 0, 0.55)" 
                    }}
                  >
                    Meta, Xbox & Instok
                  </div>
                </motion.div>
                */}
              </div>
            </div>
          </div>

          {/* MIDDLE SEPARATOR LINE */}
          <motion.div 
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
            style={{ 
              height: "100%", 
              minHeight: "360px", 
              background: "rgba(0, 0, 0, 0.08)",
              transformOrigin: "top",
            }} 
            className="hero-divider"
          />

          {/* RIGHT PANEL */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            style={{ 
              display: "flex", 
              flexDirection: "column", 
              alignItems: "flex-start", 
              gap: "2rem",
              alignSelf: "end"
            }}
            className="hero-right-panel"
          >
            {/* Grayscale sprocket-masked Avatar */}
            <motion.div
              animate={{ rotate: [0, 2, -2, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              style={{ 
                position: "relative", 
                width: "108px", 
                height: "108px", 
                background: "#000000",
                clipPath: "url(#sprocket-clip)",
                overflow: "hidden",
                filter: "grayscale(100%) contrast(110%) brightness(105%)",
              }}
            >
              <Image 
                src={avatarUrl} 
                alt={name} 
                fill 
                sizes="108px" 
                style={{ objectFit: "cover" }}
                priority
              />
            </motion.div>

            {/* Nice to meet cha' & Description */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                style={{ 
                  fontFamily: "var(--font-sans)", 
                  fontSize: "1.2rem", 
                  fontWeight: 800, 
                  color: "#000000",
                  letterSpacing: "-0.02em"
                }}
              >
                Nice to meet cha'
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                style={{ 
                  fontSize: "0.925rem", 
                  color: "rgba(0, 0, 0, 0.52)", 
                  lineHeight: 1.6,
                  maxWidth: "340px"
                }}
              >
                {description}
              </motion.p>
            </div>

            {/* Socials - LinkedIn first, Twitter last */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}
            >
              <MagneticButton
                as="a"
                href={hero?.linkedinUrl ?? "https://linkedin.com/in/tammy"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="social-link"
                strength={0.4}
              >
                <LinkedinIcon size={20} />
              </MagneticButton>
              <MagneticButton
                as="a"
                href={hero?.twitterUrl ?? "https://x.com/taamannae"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="social-link"
                strength={0.4}
              >
                <XIcon size={20} />
              </MagneticButton>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>



      <style>{`
        .social-link {
          color: var(--color-text-primary) !important;
          opacity: 0.6;
          transition: color 0.3s ease, opacity 0.3s ease !important;
        }
        .social-link:hover {
          color: var(--color-accent) !important;
          opacity: 1 !important;
        }
        .social-link svg {
          transition: transform 0.3s ease !important;
        }
        .social-link:hover svg {
          transform: scale(1.25);
        }

        @media (min-width: 901px) {
          .hero-right-panel {
            padding-top: 2.2rem !important;
            padding-left: 2rem !important;
          }
        }

        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .hero-divider {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
