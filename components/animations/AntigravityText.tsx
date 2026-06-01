"use client";

import { LazyMotion, domAnimation, m } from "framer-motion";
import { useState, useId } from "react";

interface AntigravityTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className?: string;
  style?: React.CSSProperties;
}

export default function AntigravityText({
  text,
  as: Component = "h2",
  className = "",
  style = {},
}: AntigravityTextProps) {
  const [isHovered, setIsHovered] = useState(false);
  const uniqueId = useId().replace(/:/g, "-"); // Safe for CSS selectors & SVG IDs
  const filterId = `liquid-distortion-${uniqueId}`;
  
  const letters = text.split("");

  const letterVariants = {
    initial: { 
      y: 30, 
      opacity: 0,
      filter: "blur(4px)",
    },
    animate: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        type: "spring" as const,
        stiffness: 90,
        damping: 14,
        delay: 0.1 + i * 0.012,
      }
    }),
    hover: (i: number) => ({
      y: [0, -35, 20, 0],
      opacity: [1, 0, 0, 1],
      filter: ["blur(0px)", "blur(6px)", "blur(0px)", "blur(0px)"],
      transition: {
        duration: 1.2,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
        delay: i * 0.025,
        repeat: Infinity,
        repeatDelay: 1.8,
      }
    })
  };

  return (
    <LazyMotion features={domAnimation} strict>
      {/* SVG Liquid Filter Definition local to this instance */}
      <svg width="0" height="0" style={{ position: "absolute", pointerEvents: "none" }}>
        <defs>
          <filter id={filterId} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.015 0.03" numOctaves="2" result="noise">
              <animate attributeName="baseFrequency" dur="8s" values="0.015 0.03;0.025 0.05;0.015 0.03" repeatCount="indefinite" />
            </feTurbulence>
            <m.feDisplacementMap 
              in="SourceGraphic" 
              in2="noise" 
              xChannelSelector="R" 
              yChannelSelector="G" 
              animate={{ scale: isHovered ? 16 : 2 }}
              transition={{ type: "spring", stiffness: 80, damping: 12 }}
            />
          </filter>
        </defs>
      </svg>

      <Component
        className={className}
        style={{
          display: "flex",
          flexWrap: "wrap",
          filter: `url(#${filterId})`,
          WebkitFilter: `url(#${filterId})`,
          cursor: "default",
          willChange: "transform, filter",
          transform: "translateZ(0)", // Hardware Acceleration
          ...style,
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {letters.map((char, i) => {
          if (char === " ") {
            // Keep spaces layout-perfect
            return <span key={i} style={{ width: "0.27em" }}>&nbsp;</span>;
          }
          return (
            <m.span
              key={i}
              custom={i}
              variants={letterVariants}
              initial="initial"
              animate={isHovered ? "hover" : "animate"}
              style={{ display: "inline-block", perspective: 600 }}
            >
              {char}
            </m.span>
          );
        })}
      </Component>
    </LazyMotion>
  );
}
