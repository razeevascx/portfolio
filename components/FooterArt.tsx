"use client";

import { useEffect, useRef } from "react";

export default function FooterArt() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let stop: (() => void) | undefined;
    const update = () => {
      if (!visible || motion.matches) {
        stop?.();
        stop = undefined;
        return;
      }
      import("./footer-matrix")
        .then(({ animateMatrix }) => {
          if (visible && !motion.matches && !stop) stop = animateMatrix(canvas);
        })
        .catch(() => { /* Keep the static dot pattern if the shader cannot load. */ });
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(canvas);
    motion.addEventListener("change", update);
    return () => {
      visible = false;
      observer.disconnect();
      motion.removeEventListener("change", update);
      stop?.();
    };
  }, []);

  return (
    <div aria-hidden="true" className="flex h-32 items-center justify-center sm:h-48 lg:h-64">
      <canvas
        ref={ref}
        width={1797}
        height={384}
        className="footer-matrix block h-auto w-full text-[#135c25] dark:text-[#bfff50]"
      />
    </div>
  );
}
