import { ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";
import Socialicons from "@/components/ui/Socialicons";
import CopyCommand from "@/components/ui/CopyCommand";
import Marquee from "@/components/ui/Marquee";

function Wireframe() {
  return (
    <svg
      aria-hidden="true"
      viewBox="-260 -260 520 520"
      className="pointer-events-none absolute -top-6 -right-10 w-[52%] max-w-64 md:top-1/2 md:-right-4 md:max-w-none md:-translate-y-1/2"
      fill="none"
    >
      <defs>
        <radialGradient id="hero-glow">
          <stop stopColor="#126aff" stopOpacity=".24" />
          <stop offset="1" stopColor="#126aff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hero-line" x2="1" y2="1">
          <stop stopColor="#153cbb" />
          <stop offset=".45" stopColor="#2883ff" />
          <stop offset=".75" stopColor="#a2dcff" />
          <stop offset="1" stopColor="#2863ff" />
        </linearGradient>
      </defs>
      <circle r="260" fill="url(#hero-glow)" />
      <g stroke="url(#hero-line)" strokeWidth="1.2" transform="rotate(-28)">
        {Array.from({ length: 120 }, (_, index) => {
          const angle = index * 3;
          return (
            <ellipse
              key={angle}
              cx="145"
              rx="97"
              ry="39"
              transform={`rotate(${angle}) rotate(${angle / 2} 145 0)`}
            />
          );
        })}
      </g>
    </svg>
  );
}

export default function Hero() {
  return (
    <>
      <section
        id="home"
        aria-labelledby="hero-name"
        className="relative mx-auto flex min-h-[78svh] max-w-6xl flex-col justify-center overflow-hidden px-5 pt-28 pb-12 md:py-20"
      >
        <Wireframe />
        <div className="relative md:w-1/2">
          <p className="flex items-center gap-3 font-mono text-xs tracking-widest text-zinc-400 uppercase">
            <span className="h-px w-8 bg-primary" />
            London, UK
          </p>
          <h1
            id="hero-name"
            className="mt-6 text-[clamp(3rem,15vw,7rem)] leading-none font-medium tracking-[-0.075em] md:text-[clamp(3rem,8.6vw,6.5rem)]"
          >
            Rajeev Puri<span className="text-primary">.</span>
          </h1>
          <p className="mt-4 text-2xl font-medium tracking-tight text-blue-400 md:text-3xl">
            Software engineer
          </p>
          <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-300 lg:text-lg">
            I build web applications with React, Next.js, and TypeScript.
            I write about what I learn along the way.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-medium">
            <Link
              href="/projects"
              className="flex items-center gap-2 rounded-full bg-white px-5 py-3 text-black transition-colors hover:bg-blue-100"
            >
              View projects <ArrowUpRight size={17} aria-hidden />
            </Link>
            <Link
              href="/contact"
              className="flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 transition-colors hover:border-white"
            >
              <Mail size={16} aria-hidden /> Contact
            </Link>
          </div>
          <Socialicons className="mt-9" gap="gap-6" />
        </div>
        <div className="relative mt-10 w-full max-w-xl">
          <CopyCommand command="curl -L https://razeev.com" label="View in terminal" />
        </div>
      </section>
      <Marquee />
    </>
  );
}
