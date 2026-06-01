"use client";

import { motion } from "framer-motion";

interface MarqueeTextProps {
  items: string[];
  speed?: number;
  separator?: string;
  className?: string;
  style?: React.CSSProperties;
  direction?: "left" | "right";
  textStyle?: React.CSSProperties;
}

export default function MarqueeText({
  items,
  speed = 25,
  separator = "✦",
  className,
  style,
  direction = "left",
  textStyle,
}: MarqueeTextProps) {
  // Build the repeated content string
  const content = items.join(` ${separator} `) + ` ${separator} `;
  // We repeat 4x to ensure seamless loop
  const repeatedContent = `${content}${content}${content}${content}`;

  return (
    <div
      className={className}
      style={{
        overflow: "hidden",
        whiteSpace: "nowrap",
        position: "relative",
        ...style,
      }}
    >
      {/* Fade edges */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "80px",
          background: "linear-gradient(to right, var(--color-bg), transparent)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          width: "80px",
          background: "linear-gradient(to left, var(--color-bg), transparent)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      <motion.div
        style={{
          display: "inline-block",
          ...textStyle,
        }}
        animate={{
          x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          duration: speed,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {repeatedContent}
      </motion.div>
    </div>
  );
}
