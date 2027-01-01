"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function RevealCard({ children, className, delay = 0 }: {
  children: ReactNode;
  className: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = ref.current;
    if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      card.animate(
        [{ opacity: 0, transform: "translateY(20px)" }, { opacity: 1, transform: "none" }],
        { duration: 500, delay, fill: "backwards", easing: "ease-out" },
      );
    });
    observer.observe(card);
    return () => observer.disconnect();
  }, [delay]);

  return <div ref={ref} className={className}>{children}</div>;
}
