"use client";

import { type PointerEvent, type ReactNode } from "react";
import { motion, useMotionTemplate, useReducedMotion, useSpring } from "motion/react";

export default function ProjectCardFrame({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const x = useSpring(0, { stiffness: 300, damping: 30 });
  const y = useSpring(0, { stiffness: 300, damping: 30 });
  const mask = useMotionTemplate`radial-gradient(circle 180px at ${x}px ${y}px, black 20%, transparent 100%)`;

  function trackPointer(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const nextX = event.clientX - bounds.left;
    const nextY = event.clientY - bounds.top;
    if (event.type === "pointerenter" || reducedMotion) {
      x.jump(nextX);
      y.jump(nextY);
    } else {
      x.set(nextX);
      y.set(nextY);
    }
  }

  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      onPointerEnter={trackPointer}
      onPointerMove={trackPointer}
      className="group relative min-w-0 rounded-md border border-border p-3 transition-colors hover:border-border/20 hover:bg-white/2 focus-within:border-primary/50 md:p-4"
    >
      {children}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-md border-2 border-primary shadow-glow-lg"
        variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
        transition={{ duration: reducedMotion ? 0 : 0.2 }}
        style={{ maskImage: mask, WebkitMaskImage: mask }}
      />
    </motion.div>
  );
}
