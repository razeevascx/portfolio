"use client";

import { memo, type PointerEvent } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useSpring,
} from "motion/react";

const FooterArt = memo(function FooterArt() {
  const reducedMotion = useReducedMotion();
  const x = useSpring(0, { stiffness: 300, damping: 30 });
  const y = useSpring(0, { stiffness: 300, damping: 30 });
  const mask = useMotionTemplate`radial-gradient(circle 120px at ${x}px ${y}px, black 20%, transparent 100%)`;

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
      className="group/artwork relative h-32 w-full sm:h-48 lg:h-64"
      aria-hidden="true"
      initial="rest"
      whileHover="hover"
      onPointerEnter={trackPointer}
      onPointerMove={trackPointer}
    >
      <Image
        src="https://assests.rajeevpuri.com.np/site/footer.svg"
        fill
        sizes="100vw"
        alt=""
        className="pointer-events-none select-none object-fill grayscale opacity-40 transition-opacity duration-250 group-hover/artwork:opacity-[0.12] motion-reduce:transition-none"
      />
      <motion.div
        className="pointer-events-none absolute inset-0"
        variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
        transition={{ duration: reducedMotion ? 0 : 0.25 }}
        style={{ maskImage: mask, WebkitMaskImage: mask }}
      >
        <Image
          src="https://assests.rajeevpuri.com.np/site/footer.svg"
          fill
          sizes="100vw"
          alt=""
          className="select-none object-fill"
        />
      </motion.div>
    </motion.div>
  );
});

export default FooterArt;
