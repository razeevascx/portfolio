"use client";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion, useScroll as useMotionScroll, useSpring, useTransform } from "motion/react";

export function useHorizontalScroll() {
  const section = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [distance, setDistance] = useState(0);
  const [inset, setInset] = useState(0);
  const { scrollYProgress } = useMotionScroll({
    target: section,
    offset: ["start 0.1", "end end"],
  });
  const reduceMotion = useReducedMotion();
  const targetX = useTransform(scrollYProgress, [0, 1], [inset, -distance]);
  const smoothX = useSpring(targetX, { stiffness: 220, damping: 32, mass: 0.5 });
  // The first scroll triggers the entire reveal; further scrolling moves the cards.
  const revealTarget = useTransform(scrollYProgress, (progress): number => progress > 0 ? 0 : 1);
  const reveal = useSpring(revealTarget, { stiffness: 220, damping: 32, mass: 0.5 });
  const clipPath = useTransform(reduceMotion ? revealTarget : reveal, (value) =>
    `inset(0px ${Math.max(0, value * inset)}px)`,
  );

  useEffect(() => {
    const frame = viewport.current;
    const cards = track.current;
    if (!frame || !cards) return;

    const measure = () => {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      // Match the heading's max-w-6xl container and horizontal padding.
      setInset(Math.max(0, (frame.clientWidth - (72 * rem - 40)) / 2));
      setDistance(Math.max(0, cards.scrollWidth - frame.clientWidth));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    observer.observe(cards);
    measure();
    return () => observer.disconnect();
  }, []);

  return { section, viewport, track, distance: distance + inset, x: reduceMotion ? targetX : smoothX, clipPath };
}

export function useScroll(downThreshold: number, upThreshold?: number) {
  const [scrolled, setScrolled] = useState(false);
  const scrollUpThreshold = upThreshold ?? downThreshold / 2;

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      // Hysteresis: different thresholds for up/down to prevent flickering
      setScrolled((prev) => {
        if (prev) {
          // Currently scrolled - only unscroll when below lower threshold
          return y > scrollUpThreshold;
        }
        // Currently not scrolled - only scroll when above higher threshold
        return y > downThreshold;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [downThreshold, scrollUpThreshold]);

  return scrolled;
}
