"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ParallaxSectionProps {
  children: React.ReactNode;
  speed?: number; // negative = moves opposite to scroll, positive = same direction
  className?: string;
  style?: React.CSSProperties;
  direction?: "vertical" | "horizontal";
}

export default function ParallaxSection({
  children,
  speed = -0.2,
  className,
  style,
  direction = "vertical",
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const range = 150 * speed;
  const y = useTransform(scrollYProgress, [0, 1], [0, range]);
  const x = useTransform(scrollYProgress, [0, 1], [0, range]);

  return (
    <div ref={ref} className={className} style={{ ...style, overflow: "hidden" }}>
      <motion.div
        style={{
          ...(direction === "vertical" ? { y } : { x }),
          width: "100%",
          height: "100%",
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

// Floating decorative element with parallax
export function FloatingOrb({
  color = "rgba(0, 0, 0, 0.03)",
  size = 400,
  top,
  left,
  right,
  bottom,
  speed = -0.3,
}: {
  color?: string;
  size?: number;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 150 * speed]);

  return (
    <div
      ref={ref}
      style={{
        position: "absolute",
        top,
        left,
        right,
        bottom,
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      <motion.div
        style={{
          y,
          width: size,
          height: size,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
          filter: "blur(60px)",
        }}
      />
    </div>
  );
}
