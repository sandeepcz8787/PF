"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink, Search } from "lucide-react";
import { motion } from "framer-motion";
import { useProjects } from "@/hooks/useProjects";
import { useRealtimeProjects } from "@/hooks/useRealtime";
import StaggerContainer, { StaggerItem } from "@/components/animations/StaggerContainer";
import type { Project } from "@/types";

function GithubIcon({ size = 16 }: { size?: number }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>;
}

export default function ProjectsClient() {
  useRealtimeProjects();
  const { data: projects = [], isLoading } = useProjects();
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const allTags = Array.from(new Set(projects.flatMap((p) => p.tags)));
  const filtered = projects.filter((p) => {
    const matchSearch =
      !search ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchTag = !activeTag || p.tags.includes(activeTag);
    return matchSearch && matchTag;
  });

  return (
    <div className="container-tight section-padding" style={{ paddingTop: "2rem" }}>
      {/* Header */}
      <div style={{ marginBottom: "3rem" }}>
        <span className="section-label">Portfolio</span>
        <h1 className="heading-xl" style={{ marginBottom: "1rem" }}>
          All{" "}
          <span className="text-accent-gradient">projects</span>
        </h1>
        <p style={{ color: "var(--color-text-secondary)", fontSize: "1.125rem", maxWidth: "540px" }}>
          A collection of design and engineering work spanning SaaS, mobile apps, and design systems.
        </p>
      </div>

      {/* Filters */}
      <div style={{ marginBottom: "2.5rem", display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
          }}
        >
          <Search size={15} style={{ position: "absolute", left: "0.875rem", color: "var(--color-text-muted)" }} />
          <input
            id="project-search"
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              paddingLeft: "2.5rem",
              paddingRight: "1rem",
              paddingBlock: "0.625rem",
              background: "var(--color-bg-card)",
              border: "1px solid var(--color-border)",
              borderRadius: "100px",
              color: "var(--color-text-primary)",
              fontSize: "0.875rem",
              outline: "none",
              width: "220px",
            }}
          />
        </div>
        <button
          onClick={() => setActiveTag(null)}
          style={{
            padding: "0.5rem 1rem",
            borderRadius: "100px",
            border: "1px solid",
            borderColor: !activeTag ? "var(--color-text-primary)" : "var(--color-border)",
            background: !activeTag ? "var(--color-text-primary)" : "transparent",
            color: !activeTag ? "var(--color-bg)" : "var(--color-text-secondary)",
            fontSize: "0.8125rem",
            fontWeight: 500,
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
        >
          All
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(activeTag === tag ? null : tag)}
            style={{
              padding: "0.5rem 1rem",
              borderRadius: "100px",
              border: "1px solid",
              borderColor: activeTag === tag ? "var(--color-text-primary)" : "var(--color-border)",
              background: activeTag === tag ? "var(--color-text-primary)" : "transparent",
              color: activeTag === tag ? "var(--color-bg)" : "var(--color-text-secondary)",
              fontSize: "0.8125rem",
              fontWeight: 500,
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Grid */}
      {isLoading ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1.5rem" }} className="projects-grid">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton" style={{ height: "420px", borderRadius: "20px" }} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "5rem 0", color: "var(--color-text-muted)" }}>
          No projects found matching your filters.
        </div>
      ) : (
        <StaggerContainer
          style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1.5rem" }}
          className="projects-grid"
        >
          {filtered.map((project) => (
            <StaggerItem key={project.id}>
              <motion.div
                className="card"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                style={{ overflow: "hidden" }}
              >
                <div style={{ position: "relative", height: "240px", overflow: "hidden", background: "var(--color-bg-secondary)" }}>
                  {project.coverImage ? (
                    <Image src={project.coverImage} alt={project.title} fill style={{ objectFit: "cover" }} sizes="(max-width:768px) 100vw, 50vw" />
                  ) : (
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(16,185,129,0.1))", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ fontSize: "4rem", fontWeight: 800, color: "rgba(255,255,255,0.12)", fontFamily: "var(--font-display)" }}>{project.title.charAt(0)}</span>
                    </div>
                  )}
                  {project.featured && (
                    <div style={{
                      position: "absolute",
                      top: "0.75rem",
                      left: "0.75rem",
                      padding: "0.25rem 0.625rem",
                      background: "rgba(255, 255, 255, 0.85)",
                      border: "1px solid rgba(0, 0, 0, 0.08)",
                      backdropFilter: "blur(8px)",
                      borderRadius: "100px",
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      color: "#000000",
                      letterSpacing: "0.05em"
                    }}>
                      FEATURED
                    </div>
                  )}
                </div>
                <div style={{ padding: "1.5rem" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem", marginBottom: "0.75rem" }}>
                    {project.tags.slice(0, 4).map((tag) => <span key={tag} className="skill-pill">{tag}</span>)}
                  </div>
                  <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.125rem", fontWeight: 700, color: "var(--color-text-primary)", letterSpacing: "-0.02em", marginBottom: "0.5rem" }}>{project.title}</h2>
                  <p style={{ fontSize: "0.875rem", color: "var(--color-text-secondary)", lineHeight: 1.65, marginBottom: "1.25rem", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{project.description}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <Link href={`/projects/${project.slug}`} style={{ display: "inline-flex", alignItems: "center", gap: "0.375rem", fontSize: "0.875rem", fontWeight: 600, color: "var(--color-accent-hover)", textDecoration: "none" }}>
                      Case Study <ArrowRight size={14} />
                    </Link>
                    {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-text-muted)" }}><ExternalLink size={15} /></a>}
                    {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-text-muted)" }}><GithubIcon size={15} /></a>}
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      )}

      <style>{`@media (max-width: 768px) { .projects-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
