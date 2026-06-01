"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface TextRevealProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  staggerSpeed?: number;
  children?: React.ReactNode;
}

export default function TextReveal({
  text,
  className,
  style,
  delay = 0,
  as: Tag = "h2",
  staggerSpeed = 0.03,
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  // Split text into words, preserving spaces
  const words = text.split(" ");

  return (
    <Tag
      ref={ref as React.RefObject<HTMLHeadingElement>}
      className={className}
      style={{
        ...style,
        overflow: "hidden",
      }}
    >
      <span style={{ display: "inline" }}>
        {words.map((word, wi) => (
          <span key={wi} style={{ display: "inline-block", whiteSpace: "nowrap" }}>
            {word.split("").map((char, ci) => {
              const globalIndex = words.slice(0, wi).join(" ").length + (wi > 0 ? 1 : 0) + ci;
              return (
                <motion.span
                  key={`${wi}-${ci}`}
                  style={{ display: "inline-block" }}
                  initial={{ opacity: 0, y: 40, rotateX: -45 }}
                  animate={
                    isInView
                      ? { opacity: 1, y: 0, rotateX: 0 }
                      : { opacity: 0, y: 40, rotateX: -45 }
                  }
                  transition={{
                    duration: 0.5,
                    delay: delay + globalIndex * staggerSpeed,
                    ease: [0.25, 0.4, 0.25, 1],
                  }}
                >
                  {char}
                </motion.span>
              );
            })}
            {wi < words.length - 1 && (
              <span style={{ display: "inline-block", width: "0.3em" }}>&nbsp;</span>
            )}
          </span>
        ))}
      </span>
    </Tag>
  );
}

// Variant for multi-line / JSX content: reveals word-by-word
export function WordReveal({
  children,
  className,
  style,
  delay = 0,
}: {
  children: string;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const words = children.split(" ");

  return (
    <span ref={ref} className={className} style={{ ...style, display: "inline" }}>
      {words.map((word, i) => (
        <span key={i} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top" }}>
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ y: "100%" }}
            animate={isInView ? { y: 0 } : { y: "100%" }}
            transition={{
              duration: 0.55,
              delay: delay + i * 0.06,
              ease: [0.25, 0.4, 0.25, 1],
            }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 && <>&nbsp;</>}
        </span>
      ))}
    </span>
  );
}
