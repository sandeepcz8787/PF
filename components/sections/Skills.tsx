"use client";

import { useSkills } from "@/hooks/useSkills";
import { LazyMotion, domAnimation, m } from "framer-motion";
import type { Skill } from "@/types";

interface SkillsProps {
  initialSkills?: Skill[] | null;
}

export default function Skills({ initialSkills }: SkillsProps = {}) {
  const { data: skills } = useSkills(initialSkills ?? undefined);
  const categories = ["Design", "Development", "Strategy"];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 },
    },
  };

  // Group skills
  const skillsByCategory = categories.reduce((acc, cat) => {
    acc[cat] = (skills ?? []).filter((s) => s.category === cat).sort((a, b) => a.order - b.order);
    return acc;
  }, {} as Record<string, Skill[]>);

  // If there are zero skills loaded, return null to avoid rendering empty space
  if (!skills || skills.length === 0) return null;

  return (
    <section
      id="skills"
      style={{
        paddingTop: "6rem",
        paddingBottom: "6rem",
        background: "var(--color-bg)",
        borderTop: "1px solid var(--color-border)",
      }}
    >
      <div className="container-tight">
        {/* Header Block */}
        <div style={{ marginBottom: "4rem" }} className="skills-header">
          <m.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(2rem, 4.5vw, 3.2rem)",
              fontWeight: 800,
              color: "var(--color-text-primary)",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              margin: 0,
            }}
          >
            My toolset & expertise
          </m.h2>
          <m.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{
              color: "var(--color-text-secondary)",
              fontSize: "1.05rem",
              marginTop: "0.5rem",
              maxWidth: "500px",
            }}
          >
            A cohesive collection of technologies, design capabilities, and strategic systems built through years of practice.
          </m.p>
        </div>

        <LazyMotion features={domAnimation} strict>
          {/* Main responsive grid grouping */}
          <m.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "3rem",
              alignItems: "start",
            }}
            className="skills-grid"
          >
            {categories.map((category) => {
              const list = skillsByCategory[category] ?? [];
              if (list.length === 0) return null;

              return (
                <m.div
                  key={category}
                  variants={itemVariants}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1.5rem",
                  }}
                  className="skills-category-column"
                >
                  <h3
                    style={{
                      fontSize: "0.875rem",
                      fontWeight: 700,
                      color: "var(--color-accent)",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      borderBottom: "1px solid var(--color-border)",
                      paddingBottom: "0.75rem",
                      margin: 0,
                    }}
                  >
                    {category}
                  </h3>

                  <div 
                    style={{ 
                      display: "grid", 
                      gridTemplateColumns: "repeat(auto-fill, minmax(85px, 1fr))", 
                      gap: "1.5rem", 
                      justifyContent: "start",
                      paddingBlock: "0.5rem"
                    }}
                  >
                    {list.map((skill) => (
                      <m.div
                        key={skill.id}
                        variants={itemVariants}
                        whileHover={{ scale: 1.05, y: -4 }}
                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "0.5rem",
                          cursor: "default",
                          textAlign: "center"
                        }}
                      >
                        {/* 80px Logo Icon Frame */}
                        <div
                          style={{
                            width: "80px",
                            height: "80px",
                            background: "var(--color-bg-secondary)",
                            borderRadius: "16px",
                            border: "1px solid var(--color-border)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            overflow: "hidden",
                            boxShadow: "var(--shadow-sm)",
                            transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = "var(--color-accent)";
                            e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.06)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = "var(--color-border)";
                            e.currentTarget.style.boxShadow = "var(--shadow-sm)";
                          }}
                        >
                          {skill.icon ? (
                            <img
                              src={skill.icon}
                              alt={skill.name}
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "contain",
                                padding: "14px",
                              }}
                            />
                          ) : (
                            <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-text-muted)" }}>
                              {skill.name.slice(0, 2).toUpperCase()}
                            </span>
                          )}
                        </div>

                        {/* Skill Name underneath */}
                        <span
                          style={{
                            fontSize: "0.8125rem",
                            fontWeight: 600,
                            color: "var(--color-text-primary)",
                            lineHeight: 1.2,
                            maxWidth: "90px",
                            wordBreak: "break-word",
                          }}
                        >
                          {skill.name}
                        </span>
                      </m.div>
                    ))}
                  </div>
                </m.div>
              );
            })}
          </m.div>
        </LazyMotion>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .skills-grid {
            grid-template-columns: 1fr !important;
            gap: 3.5rem !important;
          }
          .skills-header {
            margin-bottom: 2.5rem !important;
            text-align: center !important;
          }
          .skills-header p {
            margin-inline: auto !important;
          }
        }
      `}</style>
    </section>
  );
}
