"use client";

import { motion } from "motion/react";
import { type ReactNode } from "react";
import { useHorizontalScroll } from "@/hooks/scroll";

export default function ProjectScroll({
  children,
  heading,
}: Readonly<{
  children: ReactNode;
  heading: ReactNode;
}>) {
  const { section, viewport, track, distance, x, clipPath } = useHorizontalScroll();

  return (
    <section
      id="projects"
      aria-label="Projects"
      className="relative w-full"
    >
      <div className="mx-auto max-w-6xl px-5 pt-5">{heading}</div>
      <div ref={section} style={{ height: `calc(90dvh + ${distance}px)` }}>
        <div className="sticky top-[10dvh] h-[90dvh] px-5">
          <motion.div ref={viewport} style={{ clipPath }} className="h-full overflow-hidden">
            <motion.ul ref={track} style={{ x }} className="flex h-full items-center gap-3 md:gap-4">
              {children}
            </motion.ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
