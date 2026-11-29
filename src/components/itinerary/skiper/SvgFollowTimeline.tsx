"use client";

import { useRef, ReactNode } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

interface SvgFollowTimelineProps {
  children: ReactNode;
}

/**
 * Skiper19-inspired scroll-following SVG route spine for the All Days vertical timeline.
 */
export default function SvgFollowTimeline({ children }: SvgFollowTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 85%"],
  });
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className="relative pl-6 sm:pl-8">
      {/* Background static hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-[11px] top-3 w-0.5 bg-[#111113]/10 sm:left-[15px]"
      />

      {/* Scroll-driven animated SVG stroke */}
      <svg
        aria-hidden="true"
        viewBox="0 0 8 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-4 left-[8px] top-3 h-[calc(100%-28px)] w-2 sm:left-[12px]"
      >
        <motion.path
          d="M 4 0 L 4 100"
          fill="none"
          stroke="#15803D"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ pathLength }}
        />
      </svg>

      <div className="space-y-8">{children}</div>
    </div>
  );
}
