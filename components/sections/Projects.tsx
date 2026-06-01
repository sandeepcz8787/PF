"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useProjects } from "@/hooks/useProjects";
import { useRealtimeProjects } from "@/hooks/useRealtime";
import { useSiteConfig } from "@/hooks/useSiteConfig";
import RevealOnScroll from "@/components/animations/RevealOnScroll";
import StaggerContainer, { StaggerItem } from "@/components/animations/StaggerContainer";
import TextReveal from "@/components/animations/TextReveal";
import HoverTilt from "@/components/animations/HoverTilt";
import { useState } from "react";
import type { Project } from "@/types";

function ProjectCard({ 
  project, index, cardStyle 
}: { 
  project: Project; index: number; cardStyle: string;
}) {
  const [hovered, setHovered] = useState(false);

  // Check if Shipped is in the tags
  const isShipped = project.tags.join(', ').toLowerCase().includes("shipped");
  
  // Format other tags as Figma · 2025
  const displayTags = project.tags
    .map(t => t.trim())
    .filter(t => t.toLowerCase() !== "shipped")
    .join(" · ");

  const hasGif = !!project.gifUrl;
  const showGif = hovered && hasGif;

  // Render styles dynamically based on selected card variation
  let containerStyle: React.CSSProperties = {
    overflow: "hidden",
    border: "none",
    background: "transparent",
    transition: "all 0.3s ease",
  };
  let paddingStyle = "1.25rem 0.25rem 0.75rem 0.25rem";
  let imageHeight = "230px";
  let imageRadius = "16px";
  let isTiltEnabled = true;

  if (cardStyle === "glassmorphic") {
    containerStyle = {
      overflow: "hidden",
      border: "1px solid rgba(255, 255, 255, 0.08)",
      background: "rgba(255, 255, 255, 0.03)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      borderRadius: "24px",
      transition: "all 0.3s ease-out",
      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.015)",
    };
    paddingStyle = "1.25rem";
    isTiltEnabled = true;
  } else if (cardStyle === "dynamic-3d") {
    containerStyle = {
      overflow: "hidden",
      border: "1px solid var(--color-border)",
      background: "var(--color-bg-card)",
      borderRadius: "24px",
      boxShadow: "var(--shadow-sm)",
      transition: "all 0.3s ease",
    };
    paddingStyle = "1.5rem";
    isTiltEnabled = true;
  } else if (cardStyle === "compact") {
    containerStyle = {
      overflow: "hidden",
      border: "1px solid var(--color-border)",
      background: "transparent",
      borderRadius: "16px",
      transition: "all 0.25s ease",
    };
    paddingStyle = "1rem 0.75rem 0.75rem 0.75rem";
    imageHeight = "170px";
    imageRadius = "12px";
    isTiltEnabled = false;
  }

  const CardBody = (
    <div 
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={containerStyle}
      className={cardStyle !== "borderless" && cardStyle !== "compact" ? "card" : undefined}
    >
      {/* Image with clip-path reveal */}
      <motion.div
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        whileInView={{ clipPath: "inset(0 0% 0 0)" }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: index * 0.1, ease: [0.25, 0.4, 0.25, 1] }}
        style={{ 
          position: "relative", 
          height: imageHeight, 
          overflow: "hidden", 
          background: "var(--color-bg-secondary)",
          borderRadius: imageRadius,
          border: "1px solid rgba(0, 0, 0, 0.04)"
        }}
      >
        {project.coverImage ? (
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            <Image 
              src={showGif && project.gifUrl ? project.gifUrl : project.coverImage} 
              alt={project.title} 
              fill 
              sizes="(max-width: 768px) 100vw, 33vw" 
              style={{ 
                objectFit: "cover", 
                transition: "transform 0.5s ease, filter 0.3s ease",
                transform: hovered ? "scale(1.03)" : "scale(1)",
                filter: hovered && hasGif && !showGif ? "brightness(0.9)" : "none"
              }} 
              className="project-thumb" 
              unoptimized={showGif}
            />
            {hasGif && !showGif && (
              <div style={{
                position: "absolute",
                bottom: "0.75rem",
                right: "0.75rem",
                padding: "0.2rem 0.5rem",
                background: "rgba(0, 0, 0, 0.6)",
                borderRadius: "4px",
                fontSize: "0.6rem",
                fontWeight: 700,
                color: "#ffffff",
                letterSpacing: "0.05em",
                pointerEvents: "none",
                backdropFilter: "blur(4px)"
              }}>
                GIF
              </div>
            )}
          </div>
        ) : (
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(0,0,0,0.08), rgba(0,0,0,0.02))", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontFamily: "var(--font-sans)", fontSize: "3rem", fontWeight: 800, color: "rgba(0,0,0,0.08)", letterSpacing: "-0.05em" }}>{project.title.charAt(0)}</span>
          </div>
        )}
      </motion.div>

      <div style={{ padding: paddingStyle }}>
        {/* Title Line with Shipped badge */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", flexWrap: "wrap", marginBottom: "0.5rem" }}>
          <h3 style={{ 
            fontFamily: "var(--font-sans)", 
            fontSize: cardStyle === "compact" ? "1.125rem" : "1.25rem", 
            fontWeight: 700, 
            color: "var(--color-text-primary)", 
            letterSpacing: "-0.02em" 
          }}>
            {project.title}
          </h3>
          {isShipped && (
            <span style={{
              padding: "0.2rem 0.5rem",
              border: "1px solid var(--color-border)",
              borderRadius: "100px",
              fontSize: "0.6rem",
              fontWeight: 700,
              color: "var(--color-text-secondary)",
              letterSpacing: "0.05em",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.15rem",
              lineHeight: 1,
              textTransform: "uppercase"
            }}>
              SHIPPED <span style={{ fontSize: "0.7rem", marginTop: "-1px" }}>↗</span>
            </span>
          )}
        </div>

        {/* Description */}
        <p style={{ 
          fontSize: "0.875rem", 
          color: "var(--color-text-secondary)", 
          lineHeight: 1.6, 
          marginBottom: "1rem", 
          display: "-webkit-box", 
          WebkitLineClamp: cardStyle === "compact" ? 2 : 3, 
          WebkitBoxOrient: "vertical", 
          overflow: "hidden" 
        }}>
          {project.description}
        </p>

        {/* Tech metadata flat line */}
        <div style={{ 
          fontSize: "0.8rem", 
          fontWeight: 600, 
          color: "var(--color-text-muted)",
          letterSpacing: "0.02em"
        }}>
          {displayTags}
        </div>
      </div>
    </div>
  );

  return (
    <Link href={`/projects/${project.slug}`} style={{ textDecoration: "none", color: "inherit", display: "block" }}>
      {isTiltEnabled ? (
        <HoverTilt tiltStrength={5} scale={1.01}>
          {CardBody}
        </HoverTilt>
      ) : (
        <div style={{ transition: "transform 0.2s ease" }} onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; }} onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}>
          {CardBody}
        </div>
      )}
    </Link>
  );
}

export default function Projects() {
  useRealtimeProjects();
  const { data: projects = [], isLoading } = useProjects();
  const { data: config } = useSiteConfig();

  const cardStyle = config?.cardStyle ?? "borderless";

  return (
    <section id="projects" style={{ paddingTop: "1.5rem", paddingBottom: "var(--section-padding)" }}>
      <div className="container-tight">
        <RevealOnScroll style={{ marginBottom: "3rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <TextReveal
                text="Featured Projects"
                as="h2"
                className="heading-lg"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 800,
                  color: "var(--color-text-primary)",
                  fontSize: "2rem",
                  letterSpacing: "-0.02em",
                }}
              />
            </div>
            <motion.div
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              <Link href="/projects" className="btn-ghost" style={{ borderColor: "var(--color-border)", color: "var(--color-text-primary)" }}>All projects <ArrowRight size={16} /></Link>
            </motion.div>
          </div>
        </RevealOnScroll>

        {isLoading ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }} className="projects-grid">
            {[1,2,3].map((i) => <div key={i} className="skeleton" style={{ height: "400px", borderRadius: "20px" }} />)}
          </div>
        ) : (
          <StaggerContainer style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }} className="projects-grid">
            {projects.map((project, index) => (
              <StaggerItem key={project.id}>
                <ProjectCard project={project} index={index} cardStyle={cardStyle} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </div>
      <style>{`
        @media (max-width: 900px) { .projects-grid { grid-template-columns: 1fr !important; } }
        @media (min-width: 901px) and (max-width: 1100px) { .projects-grid { grid-template-columns: repeat(2, 1fr) !important; } }
      `}</style>
    </section>
  );
}
