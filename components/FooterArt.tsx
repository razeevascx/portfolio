"use client";

import { memo, type PointerEvent } from "react";
import Image from "next/image";
const FooterArt = memo(function FooterArt() {
  function trackPointer(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const nextX = event.clientX - bounds.left;
    const nextY = event.clientY - bounds.top;
    const style = event.currentTarget.style;
    style.setProperty("--spot-x", `${nextX}px`);
    style.setProperty("--spot-y", `${nextY}px`);
  }

  return (
    <div
      className="group/artwork relative h-32 w-full sm:h-48 lg:h-64"
      aria-hidden="true"
      onPointerEnter={trackPointer}
      onPointerMove={trackPointer}
    >
      <Image
        src="/footer.svg"
        fill
        sizes="100vw"
        alt=""
        className="pointer-events-none select-none object-fill grayscale opacity-40 transition-opacity duration-250 group-hover/artwork:opacity-[0.12] motion-reduce:transition-none"
      />
      <div
        className="footer-spotlight pointer-events-none absolute inset-0 opacity-0 group-hover/artwork:opacity-100 motion-safe:transition-opacity duration-250"
      >
        <Image
          src="/footer.svg"
          fill
          sizes="100vw"
          alt=""
          className="select-none object-fill"
        />
      </div>
    </div>
  );
});

export default FooterArt;
