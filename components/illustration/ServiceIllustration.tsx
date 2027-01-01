"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";

const illustrations = {
  BrandingIllustration: lazy(() => import("./ServiceIllustrations").then(m => ({ default: m.BrandingIllustration }))),
  DevOpsIllustration: lazy(() => import("./ServiceIllustrations").then(m => ({ default: m.DevOpsIllustration }))),
  FullStackIllustration: lazy(() => import("./ServiceIllustrations").then(m => ({ default: m.FullStackIllustration }))),
  UIUXIllustration: lazy(() => import("./ServiceIllustrations").then(m => ({ default: m.UIUXIllustration }))),
};

export default function ServiceIllustration({ name }: { name: keyof typeof illustrations }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const Illustration = illustrations[name];

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      setVisible(true);
    }, { rootMargin: "250px" });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="size-full">
      {visible && <Suspense fallback={null}><Illustration /></Suspense>}
    </div>
  );
}
