"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Mail } from "lucide-react";
import { useHero } from "@/hooks/useHero";
import { useRealtimeHero } from "@/hooks/useRealtime";
import MagneticButton from "@/components/animations/MagneticButton";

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

export default function About() {
  useRealtimeHero();
  const { data: hero } = useHero();
  const [isTitleHovered, setIsTitleHovered] = useState(false);
  const [isNameHovered, setIsNameHovered] = useState(false);

  const name = hero?.name === "Tammy" ? "Taamannae" : (hero?.name ?? "Taamannae");
  const portraitUrl = hero?.portraitUrl ?? "/sandeep_avatar.png";
  const twitterUrl = hero?.twitterUrl ?? "https://x.com/taamannae";
  const linkedinUrl = hero?.linkedinUrl ?? "https://linkedin.com/in/tammy";

  // Custom about title and bio from database with default fallbacks
  const aboutTitle = hero?.aboutTitle || "Hello,";
  const bio = hero?.aboutBio || "I'm a product designer who thrives on all things ambiguous and gnarly. With a strong focus on craft, storytelling, and high exploration output, I enjoy diving into the details, solving problems thoughtfully, and bringing order to chaos.";

  // Day Job & Out of Office Dynamic database values with hardcoded seed fallbacks
  const aboutDayJob = hero?.aboutDayJob || "Currently, I am a Staff Product Designer at Figma. Before that, I co-founded Octoshop, designed at Meta, Xbox, and Wish, and freelanced for startups, VC firms, and agencies. I hold an HBSc in Neuroscience, Computer Science, and Statistics, along with an MI from the University of Toronto.";
  const aboutOutOfOffice = hero?.aboutOutOfOffice || "When I'm not building things, I love traveling, playing video games, baking, cooking, painting, and capturing moments through photography. I'm a natural puzzler with a passion for trivia and crosswords—maybe even to a concerning degree! If I've piqued your interest, feel free to reach out!";

  // Superpowers Dynamic database values with hardcoded seed fallbacks
  const superpower1Title = hero?.superpower1Title || "Structure in ambiguity";
  const superpower1Desc = hero?.superpower1Desc || "I have a knack for adding clarity and structure to ambiguous problems and environments. I love making complex situations easier for others to navigate and understand.";

  const superpower2Title = hero?.superpower2Title || "Storytelling";
  const superpower2Desc = hero?.superpower2Desc || "I love taking complicated concepts and crafting easy to understand narratives through animations and visuals on slide decks.";

  const superpower3Title = hero?.superpower3Title || "Design speed";
  const superpower3Desc = hero?.superpower3Desc || "I have optimized my workflows and tools to focus on generating ideas and exploring a larger volume of options in a shorter amount of time, allowing me to explore solutions thoroughly and deeply.";

  const superpower4Title = hero?.superpower4Title || "Design 🤝 development";
  const superpower4Desc = hero?.superpower4Desc || "As a trained engineer, I understand software systems and limitations. I can also get in the trenches with my devs. This means anything from fixing small bugs in production to code reviews in Github.";

  // Experience Dynamic database values with hardcoded seed fallbacks
  const exp1Years = hero?.exp1Years || "2023–Now";
  const exp1Company = hero?.exp1Company || "Figma";
  const exp1Role = hero?.exp1Role || "Product designer";
  const exp1Desc = hero?.exp1Desc || "Product designer on AI.";

  const exp2Years = hero?.exp2Years || "2016–2023";
  const exp2Company = hero?.exp2Company || "Freelance";
  const exp2Role = hero?.exp2Role || "Product designer";
  const exp2Desc = hero?.exp2Desc || "Led the design and implementation of interfaces, 0-1 design systems, landing pages and promotional material for various YC companies such as Brightdrop, Rally.video, Webapp.io, Datafold and VC firms such as Saltwater.";

  const exp3Years = hero?.exp3Years || "2020–2021";
  const exp3Company = hero?.exp3Company || "Instok";
  const exp3Role = hero?.exp3Role || "Co-founder & Head of design";
  const exp3Desc = hero?.exp3Desc || "Designed full branding and UX of a web extension to help users compare prices, get cashback from purchases, and set up alerts for out-of-stock items. Established and coded a Design System that saved engineering 30 hrs/month/dev. Acquired by Ibotta 2021. $300k ARR, 150k + downloads on Google Chrome, multi-million dollar acquisition";

  const exp4Years = hero?.exp4Years || "2020–2021";
  const exp4Company = hero?.exp4Company || "Not Dev";
  const exp4Role = hero?.exp4Role || "Product designer";
  const exp4Desc = hero?.exp4Desc || "Designed and built custom interface templates, visual assets, and high-fidelity interaction prototypes.";

  // Education Dynamic database values with hardcoded seed fallbacks
  const edu1Years = hero?.edu1Years || "2018–2020";
  const edu1School = hero?.edu1School || "University of Toronto";
  const edu1Degree = hero?.edu1Degree || "Master of Information (MI) in User Experience Design";
  const edu1Desc = hero?.edu1Desc || "Specialized in Human-Computer Interaction, cognitive design, and systems usability.";

  const edu2Years = hero?.edu2Years || "2014–2018";
  const edu2School = hero?.edu2School || "University of Toronto";
  const edu2Degree = hero?.edu2Degree || "Honours Bachelor of Science (HBSc) in Neuroscience & Computer Science";
  const edu2Desc = hero?.edu2Desc || "Conducted cognitive research at the intersection of biological neurological systems, computational systems, and statistical interface modeling.";

  const edu3Years = hero?.edu3Years || "";
  const edu3School = hero?.edu3School || "";
  const edu3Degree = hero?.edu3Degree || "";
  const edu3Desc = hero?.edu3Desc || "";

  const edu4Years = hero?.edu4Years || "";
  const edu4School = hero?.edu4School || "";
  const edu4Degree = hero?.edu4Degree || "";
  const edu4Desc = hero?.edu4Desc || "";

  return (
    <section 
      id="about" 
      style={{ 
        paddingTop: "7.5rem", 
        paddingBottom: "6rem", 
        background: "var(--color-bg)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center"
      }}
    >
      {/* Spray Paint SVG Filter Definition */}
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <filter id="spray-paint" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.22" numOctaves="4" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.5" xChannelSelector="R" yChannelSelector="G" result="displaced" />
            <feGaussianBlur in="displaced" stdDeviation="1.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="about-title-liquid" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.015 0.03" numOctaves="2" result="noise">
              <animate attributeName="baseFrequency" dur="8s" values="0.015 0.03;0.025 0.05;0.015 0.03" repeatCount="indefinite" />
            </feTurbulence>
            <motion.feDisplacementMap 
              in="SourceGraphic" 
              in2="noise" 
              xChannelSelector="R" 
              yChannelSelector="G" 
              animate={{ scale: isTitleHovered ? 16 : 2 }}
              transition={{ type: "spring", stiffness: 80, damping: 12 }}
            />
          </filter>

          <filter id="about-name-liquid" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.015 0.03" numOctaves="2" result="noise">
              <animate attributeName="baseFrequency" dur="8s" values="0.015 0.03;0.025 0.05;0.015 0.03" repeatCount="indefinite" />
            </feTurbulence>
            <motion.feDisplacementMap 
              in="SourceGraphic" 
              in2="noise" 
              xChannelSelector="R" 
              yChannelSelector="G" 
              animate={{ scale: isNameHovered ? 16 : 2 }}
              transition={{ type: "spring", stiffness: 80, damping: 12 }}
            />
          </filter>
        </defs>
      </svg>

      <div className="container-tight">
        {/* Main Grid: Bio & Portrait */}
        <div 
          style={{ 
            display: "grid", 
            gridTemplateColumns: "1.1fr 1.9fr", 
            gap: "5rem", 
            alignItems: "start" 
          }} 
          className="about-grid"
        >
          {/* LEFT PANEL: Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <div 
              style={{ 
                position: "relative", 
                width: "100%", 
                height: "500px", 
                borderRadius: "24px", 
                overflow: "hidden", 
                border: "1px solid rgba(0, 0, 0, 0.08)",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.035)",
              }}
              className="about-image-card"
            >
              <Image 
                src={portraitUrl} 
                alt={name} 
                fill 
                sizes="(max-width: 900px) 100vw, 40vw" 
                style={{ objectFit: "cover" }}
                priority
              />
            </div>
          </motion.div>

          {/* RIGHT PANEL: Bio & Details */}
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {/* Header block */}
            <div style={{ display: "flex", flexDirection: "column" }}>
              {/* Fuzzy Smudge Spray Paint Header with Liquid Distortion */}
              <motion.h1
                initial={{ opacity: 0, filter: "blur(5px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "clamp(2.5rem, 5.5vw, 4.4rem)",
                  fontWeight: 800,
                  color: "#1c1c1a",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.1,
                  filter: "url(#about-title-liquid)",
                  WebkitFilter: "url(#about-title-liquid)",
                  textShadow: "0 0 1px rgba(0,0,0,0.8), 0 0 4px rgba(0,0,0,0.15)",
                  cursor: "default",
                }}
                onMouseEnter={() => setIsTitleHovered(true)}
                onMouseLeave={() => setIsTitleHovered(false)}
              >
                {aboutTitle}
              </motion.h1>

              {/* Tagline / Name Header with Liquid Distortion */}
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "clamp(2.5rem, 5.5vw, 4.4rem)",
                  fontWeight: 800,
                  color: "rgba(0, 0, 0, 0.52)",
                  letterSpacing: "-0.04em",
                  lineHeight: 1.05,
                  marginTop: "0.2rem",
                  marginBottom: "1rem",
                  filter: "url(#about-name-liquid)",
                  WebkitFilter: "url(#about-name-liquid)",
                  textShadow: "0 0 1px rgba(0,0,0,0.3), 0 0 4px rgba(0,0,0,0.05)",
                  cursor: "default",
                }}
                onMouseEnter={() => setIsNameHovered(true)}
                onMouseLeave={() => setIsNameHovered(false)}
              >
                I'm {name}
              </motion.h2>

              {/* Phonetic guide */}
              {name === "Taamannae" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "1.1rem",
                    color: "rgba(0, 0, 0, 0.45)",
                    letterSpacing: "0.02em",
                    marginBottom: "1.5rem"
                  }}
                >
                  /tah · maan · nuh/
                </motion.div>
              )}
            </div>

            {/* Description block */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{ 
                fontFamily: "var(--font-sans)",
                fontSize: "1.125rem", 
                color: "rgba(0, 0, 0, 0.65)", 
                lineHeight: 1.6,
                maxWidth: "640px"
              }}
            >
              {bio}
            </motion.p>

            {/* Two Sub-Columns for Day job and Out of office */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              style={{ 
                display: "grid", 
                gridTemplateColumns: "1fr 1fr", 
                gap: "3rem", 
                marginTop: "1rem" 
              }} 
              className="about-subgrid"
            >
              {/* Day job column */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <h3 
                  style={{ 
                    fontSize: "0.95rem", 
                    fontWeight: 700, 
                    color: "#000000",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em"
                  }}
                >
                  Day job
                </h3>
                <p 
                  style={{ 
                    fontSize: "0.925rem", 
                    color: "rgba(0, 0, 0, 0.55)", 
                    lineHeight: 1.6 
                  }}
                >
                  {aboutDayJob}
                </p>
              </div>

              {/* Out of office column */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <h3 
                  style={{ 
                    fontSize: "0.95rem", 
                    fontWeight: 700, 
                    color: "#000000",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em"
                  }}
                >
                  Out of office
                </h3>
                <p 
                  style={{ 
                    fontSize: "0.925rem", 
                    color: "rgba(0, 0, 0, 0.55)", 
                    lineHeight: 1.6 
                  }}
                >
                  {aboutOutOfOffice}
                </p>
              </div>
            </motion.div>

            {/* Bottom Horizontal Social Links */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: "1.75rem", 
                marginTop: "1.5rem" 
              }}
            >
              <MagneticButton
                as="a"
                href={linkedinUrl}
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
                href={`mailto:${hero?.name === "Tammy" ? "tammy@figma.com" : "taamannae@gmail.com"}`}
                aria-label="Email"
                className="social-link"
                strength={0.4}
              >
                <Mail size={20} />
              </MagneticButton>

              <MagneticButton
                as="a"
                href={twitterUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="social-link"
                strength={0.4}
              >
                <XIcon size={20} />
              </MagneticButton>
            </motion.div>
          </div>
        </div>

        {/* 1. Superpowers Divider & Section */}
        <hr style={{ border: "none", borderTop: "1px solid rgba(0, 0, 0, 0.08)", marginBlock: "4.5rem 4rem" }} />

        <div style={{ display: "grid", gridTemplateColumns: "0.8fr 2.2fr", gap: "4rem", alignItems: "start" }} className="superpowers-grid">
          <div>
            <h2 style={{ fontFamily: "var(--font-sans)", fontSize: "2.2rem", fontWeight: 800, color: "#000000", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
              My super powers
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3.5rem 3rem" }} className="powers-subgrid">
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#000000", letterSpacing: "-0.01em" }}>
                {superpower1Title}
              </h3>
              <p style={{ fontSize: "0.925rem", color: "rgba(0, 0, 0, 0.55)", lineHeight: 1.6 }}>
                {superpower1Desc}
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#000000", letterSpacing: "-0.01em" }}>
                {superpower2Title}
              </h3>
              <p style={{ fontSize: "0.925rem", color: "rgba(0, 0, 0, 0.55)", lineHeight: 1.6 }}>
                {superpower2Desc}
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#000000", letterSpacing: "-0.01em" }}>
                {superpower3Title}
              </h3>
              <p style={{ fontSize: "0.925rem", color: "rgba(0, 0, 0, 0.55)", lineHeight: 1.6 }}>
                {superpower3Desc}
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#000000", letterSpacing: "-0.01em" }}>
                {superpower4Title}
              </h3>
              <p style={{ fontSize: "0.925rem", color: "rgba(0, 0, 0, 0.55)", lineHeight: 1.6 }}>
                {superpower4Desc}
              </p>
            </div>
          </div>
        </div>

        {/* 2. Experience Divider & Section */}
        <hr style={{ border: "none", borderTop: "1px solid rgba(0, 0, 0, 0.08)", marginBlock: "4.5rem 4rem" }} />

        <div style={{ display: "grid", gridTemplateColumns: "0.8fr 2.2fr", gap: "4rem", alignItems: "start" }} className="experience-grid">
          <div>
            <h2 style={{ fontFamily: "var(--font-sans)", fontSize: "2.2rem", fontWeight: 800, color: "#000000", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
              Experience
            </h2>
          </div>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "3.5rem" }}>
            {/* Experience Item 1 */}
            <div style={{ display: "grid", gridTemplateColumns: "0.3fr 0.7fr", gap: "2rem", alignItems: "start" }} className="experience-row">
              <div style={{ fontSize: "1rem", fontWeight: 700, color: "#000000" }}>
                {exp1Years}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#000000", margin: 0 }}>
                  {exp1Company}
                </h4>
                <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "rgba(0, 0, 0, 0.45)" }}>
                  {exp1Role}
                </div>
                <p style={{ fontSize: "0.925rem", color: "rgba(0, 0, 0, 0.55)", lineHeight: 1.6, marginTop: "0.5rem", marginBottom: 0 }}>
                  {exp1Desc}
                </p>
              </div>
            </div>

            {/* Experience Item 2 */}
            <div style={{ display: "grid", gridTemplateColumns: "0.3fr 0.7fr", gap: "2rem", alignItems: "start" }} className="experience-row">
              <div style={{ fontSize: "1rem", fontWeight: 700, color: "#000000" }}>
                {exp2Years}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#000000", margin: 0 }}>
                  {exp2Company}
                </h4>
                <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "rgba(0, 0, 0, 0.45)" }}>
                  {exp2Role}
                </div>
                <p style={{ fontSize: "0.925rem", color: "rgba(0, 0, 0, 0.55)", lineHeight: 1.6, marginTop: "0.5rem", marginBottom: 0 }}>
                  {exp2Desc}
                </p>
              </div>
            </div>

            {/* Experience Item 3 */}
            {exp3Company && (
              <div style={{ display: "grid", gridTemplateColumns: "0.3fr 0.7fr", gap: "2rem", alignItems: "start" }} className="experience-row">
                <div style={{ fontSize: "1rem", fontWeight: 700, color: "#000000" }}>
                  {exp3Years}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                  <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#000000", margin: 0 }}>
                    {exp3Company}
                  </h4>
                  <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "rgba(0, 0, 0, 0.45)" }}>
                    {exp3Role}
                  </div>
                  <p style={{ fontSize: "0.925rem", color: "rgba(0, 0, 0, 0.55)", lineHeight: 1.6, marginTop: "0.5rem", marginBottom: 0 }}>
                    {exp3Desc}
                  </p>
                </div>
              </div>
            )}

            {/* Experience Item 4 */}
            {exp4Company && (
              <div style={{ display: "grid", gridTemplateColumns: "0.3fr 0.7fr", gap: "2rem", alignItems: "start" }} className="experience-row">
                <div style={{ fontSize: "1rem", fontWeight: 700, color: "#000000" }}>
                  {exp4Years}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                  <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#000000", margin: 0 }}>
                    {exp4Company}
                  </h4>
                  <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "rgba(0, 0, 0, 0.45)" }}>
                    {exp4Role}
                  </div>
                  <p style={{ fontSize: "0.925rem", color: "rgba(0, 0, 0, 0.55)", lineHeight: 1.6, marginTop: "0.5rem", marginBottom: 0 }}>
                    {exp4Desc}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 3. Education Divider & Section */}
        <hr style={{ border: "none", borderTop: "1px solid rgba(0, 0, 0, 0.08)", marginBlock: "4.5rem 4rem" }} />

        <div style={{ display: "grid", gridTemplateColumns: "0.8fr 2.2fr", gap: "4rem", alignItems: "start" }} className="education-grid">
          <div>
            <h2 style={{ fontFamily: "var(--font-sans)", fontSize: "2.2rem", fontWeight: 800, color: "#000000", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
              Education
            </h2>
          </div>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "3.5rem" }}>
            {/* Education Item 1 */}
            <div style={{ display: "grid", gridTemplateColumns: "0.3fr 0.7fr", gap: "2rem", alignItems: "start" }} className="education-row">
              <div style={{ fontSize: "1rem", fontWeight: 700, color: "#000000" }}>
                {edu1Years}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#000000", margin: 0 }}>
                  {edu1School}
                </h4>
                <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "rgba(0, 0, 0, 0.45)" }}>
                  {edu1Degree}
                </div>
                <p style={{ fontSize: "0.925rem", color: "rgba(0, 0, 0, 0.55)", lineHeight: 1.6, marginTop: "0.5rem", marginBottom: 0 }}>
                  {edu1Desc}
                </p>
              </div>
            </div>

            {/* Education Item 2 */}
            {edu2School && (
              <div style={{ display: "grid", gridTemplateColumns: "0.3fr 0.7fr", gap: "2rem", alignItems: "start" }} className="education-row">
                <div style={{ fontSize: "1rem", fontWeight: 700, color: "#000000" }}>
                  {edu2Years}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                  <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#000000", margin: 0 }}>
                    {edu2School}
                  </h4>
                  <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "rgba(0, 0, 0, 0.45)" }}>
                    {edu2Degree}
                  </div>
                  <p style={{ fontSize: "0.925rem", color: "rgba(0, 0, 0, 0.55)", lineHeight: 1.6, marginTop: "0.5rem", marginBottom: 0 }}>
                    {edu2Desc}
                  </p>
                </div>
              </div>
            )}

            {/* Education Item 3 */}
            {edu3School && (
              <div style={{ display: "grid", gridTemplateColumns: "0.3fr 0.7fr", gap: "2rem", alignItems: "start" }} className="education-row">
                <div style={{ fontSize: "1rem", fontWeight: 700, color: "#000000" }}>
                  {edu3Years}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                  <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#000000", margin: 0 }}>
                    {edu3School}
                  </h4>
                  <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "rgba(0, 0, 0, 0.45)" }}>
                    {edu3Degree}
                  </div>
                  <p style={{ fontSize: "0.925rem", color: "rgba(0, 0, 0, 0.55)", lineHeight: 1.6, marginTop: "0.5rem", marginBottom: 0 }}>
                    {edu3Desc}
                  </p>
                </div>
              </div>
            )}

            {/* Education Item 4 */}
            {edu4School && (
              <div style={{ display: "grid", gridTemplateColumns: "0.3fr 0.7fr", gap: "2rem", alignItems: "start" }} className="education-row">
                <div style={{ fontSize: "1rem", fontWeight: 700, color: "#000000" }}>
                  {edu4Years}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                  <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#000000", margin: 0 }}>
                    {edu4School}
                  </h4>
                  <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "rgba(0, 0, 0, 0.45)" }}>
                    {edu4Degree}
                  </div>
                  <p style={{ fontSize: "0.925rem", color: "rgba(0, 0, 0, 0.55)", lineHeight: 1.6, marginTop: "0.5rem", marginBottom: 0 }}>
                    {edu4Desc}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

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


        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 3.5rem !important;
          }
          .about-image-card {
            height: 380px !important;
          }
          .about-subgrid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .superpowers-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .powers-subgrid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .experience-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .experience-row {
            grid-template-columns: 1fr !important;
            gap: 0.5rem !important;
          }
          .education-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .education-row {
            grid-template-columns: 1fr !important;
            gap: 0.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
