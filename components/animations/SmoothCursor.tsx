"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function SmoothCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { stiffness: 500, damping: 28, mass: 0.5 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    },
    [cursorX, cursorY, isVisible]
  );

  useEffect(() => {
    // Detect touch device
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(isTouch);
    if (isTouch) return;

    window.addEventListener("mousemove", handleMouseMove);

    // Track interactive element hover
    const handleOverInteractive = () => setIsHovering(true);
    const handleLeaveInteractive = () => setIsHovering(false);

    const attachListeners = () => {
      const interactiveElements = document.querySelectorAll(
        "a, button, [role='button'], .card, input, textarea, .skill-pill, .btn-primary, .btn-ghost, .magnetic-target"
      );
      interactiveElements.forEach((el) => {
        el.addEventListener("mouseenter", handleOverInteractive);
        el.addEventListener("mouseleave", handleLeaveInteractive);
      });
    };

    // Initial attach + MutationObserver for dynamic elements
    attachListeners();
    const observer = new MutationObserver(() => attachListeners());
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      observer.disconnect();
    };
  }, [handleMouseMove]);

  if (isTouchDevice) return null;

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        className="custom-cursor"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: smoothX,
          y: smoothY,
          width: isHovering ? 48 : 12,
          height: isHovering ? 48 : 12,
          borderRadius: "50%",
          background: isHovering ? "rgba(0, 0, 0, 0.06)" : "rgba(0, 0, 0, 0.85)",
          border: isHovering ? "1.5px solid rgba(0, 0, 0, 0.2)" : "none",
          pointerEvents: "none",
          zIndex: 9998,
          transform: "translate(-50%, -50%)",
          opacity: isVisible ? 1 : 0,
          mixBlendMode: isHovering ? "normal" : "normal",
        }}
        animate={{
          scale: isHovering ? 1 : 1,
          width: isHovering ? 48 : 12,
          height: isHovering ? 48 : 12,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      />
      {/* Trailing ring */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: smoothX,
          y: smoothY,
          width: 36,
          height: 36,
          borderRadius: "50%",
          border: "1px solid rgba(0, 0, 0, 0.15)",
          pointerEvents: "none",
          zIndex: 9997,
          transform: "translate(-50%, -50%)",
          opacity: isVisible && !isHovering ? 0.6 : 0,
        }}
        transition={{ type: "spring", stiffness: 250, damping: 20 }}
      />
      <style>{`
        @media (pointer: fine) {
          * { cursor: none !important; }
        }
      `}</style>
    </>
  );
}
