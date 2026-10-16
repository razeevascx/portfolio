"use client";

import * as motion from "motion/react-client";
import Link from "next/link";
import { useState, memo } from "react";
import Container from "@/components/Container";
import MobileMenu from "@/components/MobileMenu";
import { Menu, X } from "lucide-react";
import { AnimatePresence } from "motion/react";
import Image from "next/image";
import { navlink as quicklink } from "@/lib/Navlinks";
import { cn } from "@/lib/utils";
import { useScroll } from "@/hooks/scroll";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const scrolled = useScroll(10);

  return (
    <nav
      aria-label="Main navigation"
      className={cn(
        "sticky top-1 z-50 mx-auto w-full max-w-6xl border-b border-transparent  py-4 md:rounded-md md:border motion-safe:transition-all motion-safe:duration-200 motion-safe:ease-out",
        scrolled &&
          "border-zinc-800/60  backdrop-blur-sm  md:top-2 md:max-w-5xl md:shadow-lg md:shadow-black/20",
      )}
    >
      <Container
        className={cn(
          "px-4 motion-safe:transition-all motion-safe:duration-200",
          scrolled && "md:px-2",
        )}
      >
        <div className="flex justify-between ">
          <motion.div whileTap={{ scale: 1.05 }} className="cursor-pointer">
            <Link href="/" aria-label="Home">
              <Image
                src="/logo.svg"
                width={50}
                height={25}
                alt="logo"
                loading="eager"
                className="hover:opacity-80 transition-opacity h-6 md:h-8 w-auto"
              />
            </Link>
          </motion.div>

          <NavLinks />

          <motion.a
            href="mailto:contact@razeev.com"
            className="hidden md:flex items-center hover:text-blue-500 hover:underline font-semibold transition-all "
          >
            contact@razeev.com
          </motion.a>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </Container>

      <AnimatePresence mode="wait">
        {isOpen && <MobileMenu onClose={() => setIsOpen(false)} />}
      </AnimatePresence>
    </nav>
  );
}

const NavLinks = memo(function NavLinks() {
  return (
    <div className="hidden md:flex space-x-6 lg:space-x-8">
      {quicklink.map((link) => (
        <motion.a
          key={link.id}
          href={link.url}
          className="flex items-center hover:text-blue-500 text-sm lg:text-base font-semibold transition-colors"
          whileTap={{ scale: 1.1 }}
        >
          {link.title}
        </motion.a>
      ))}
    </div>
  );
});

export default memo(Navbar);
