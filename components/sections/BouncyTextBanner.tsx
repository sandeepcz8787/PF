"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const words = ["Crafting", "digital", "experiences", "that", "matter"];

export default function BouncyTextBanner() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Fade out and slide up when scrolling past
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [60, 0, 0, -80]);

  return (
    <section
      ref={sectionRef}
      style={{
        paddingBlock: "clamp(4rem, 10vw, 8rem)",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <motion.div
        className="container-tight"
        style={{ opacity, y }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "clamp(0.5rem, 2vw, 1.25rem)",
            lineHeight: 1.1,
          }}
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 80, scale: 0.7, rotateX: -30 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              viewport={{ once: false, margin: "-50px" }}
              transition={{
                type: "spring",
                stiffness: 120,
                damping: 12,
                mass: 0.8,
                delay: i * 0.1,
              }}
              style={{
                display: "inline-block",
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.5rem, 7vw, 6rem)",
                fontWeight: 800,
                letterSpacing: "-0.04em",
                color: i === 1 || i === 2
                  ? "rgba(0, 0, 0, 0.18)"
                  : "#000000",
                perspective: 600,
              }}
            >
              {word}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
