"use client";

import { useEffect, useState } from "react";
import { loadSoundPreference, playSound, setSoundMuted } from "@/lib/sounds/glass-pin";
import { Moon, Sun, Volume2, VolumeX } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { navlink } from "@/lib/Navlinks";
import { useScroll } from "@/hooks/scroll";

const controlClass = "grid h-10 w-8 min-[360px]:w-10 place-items-center rounded-md transition-colors hover:bg-foreground/10 focus-visible:outline-primary";
const links = [{ id: "home", title: "Home", url: "/" }, ...navlink];

function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // The theme still works when browser storage is disabled.
  }
}

export default function Navbar() {
  const [muted, setMuted] = useState(false);
  useEffect(() => {
    setMuted(loadSoundPreference());

    function handleClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const control = event.target.closest(
        'a[href], button, [role="button"], input[type="button"], input[type="submit"], input[type="reset"]',
      );
      if (!control || control.matches('[data-sound-toggle], :disabled, [aria-disabled="true"]')) return;
      playSound();
    }

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  const scrolled = useScroll(10);
  const active = useSelectedLayoutSegment() ?? "home";

  return (
    <nav
      aria-label="Main navigation"
      className={`sticky top-1 z-50 mx-auto grid w-full max-w-6xl grid-cols-[auto_1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center border-b px-1 min-[360px]:px-3 sm:px-4 py-2 text-sm font-semibold rounded-md md:border md:text-base motion-safe:transition-all motion-safe:duration-200 ${
        scrolled
          ? "border-border bg-background/80 backdrop-blur-sm md:top-2 md:shadow-lg md:shadow-black/20"
          : "border-transparent"
      }`}
    >
      <div className="flex gap-0.5 sm:gap-1">
        {links.map((link) => (
          <Link
            key={link.id}
            href={link.url}
            aria-current={active === link.id ? "true" : undefined}
            className="rounded-md px-1 min-[390px]:px-2 py-2 text-muted-foreground transition-colors hover:bg-foreground/5 aria-[current=true]:bg-foreground/10 aria-[current=true]:text-foreground sm:px-3"
          >
            {link.title}
          </Link>
        ))}
      </div>
      <Link
        href="/"
        aria-label="Home"
        className="justify-self-center p-1 transition-opacity hover:opacity-80"
      >
        <Image
          src="/logo.svg"
          width={32}
          height={32}
          alt=""
          loading="eager"
          className="size-7 invert dark:invert-0 md:size-8"
        />
      </Link>
      <div className="flex justify-self-end">
        <button
          type="button"
          data-sound-toggle
          aria-label="Sound effects"
          aria-pressed={!muted}
          title={muted ? "Enable sound" : "Mute sound"}
          className={controlClass}
          onClick={() => {
            setSoundMuted(!muted);
            setMuted(!muted);
          }}
        >
          {muted ? <VolumeX aria-hidden className="size-5" /> : <Volume2 aria-hidden className="size-5" />}
        </button>
        <span aria-hidden="true" className="h-4 w-px self-center bg-foreground/30" />
        <button
          type="button"
          onClick={toggleTheme}
          className={controlClass}
        >
          <span className="sr-only dark:hidden">Switch to dark mode</span>
          <span className="sr-only hidden dark:block">
            Switch to light mode
          </span>
          <Sun aria-hidden className="hidden size-5 dark:block" />
          <Moon aria-hidden className="size-5 dark:hidden" />
        </button>
      </div>
    </nav>
  );
}
