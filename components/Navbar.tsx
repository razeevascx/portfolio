"use client";

import { Moon, Sun } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { navlink } from "@/lib/Navlinks";
import { useScroll } from "@/hooks/scroll";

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
      <div className="flex items-center justify-self-end gap-1 sm:gap-2">
        <a
          href="mailto:contact@razeev.com"
          className="py-2 transition-colors hover:text-primary"
        >
          <span className="md:hidden">Email</span>
          <span className="hidden md:inline">contact@razeev.com</span>
        </a>
        <button
          type="button"
          onClick={toggleTheme}
          className="grid size-10 place-items-center rounded-md transition-colors hover:bg-foreground/10 focus-visible:outline-primary"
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
