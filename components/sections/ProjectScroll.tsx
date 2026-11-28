import { type ReactNode } from "react";

export default function ProjectScroll({
  children,
  heading,
}: Readonly<{
  children: ReactNode;
  heading: ReactNode;
}>) {
  return (
    <section
      id="projects"
      aria-label="Projects"
      className="mx-auto w-full max-w-6xl px-5 pt-5"
    >
      {heading}
      <ul className="grid grid-cols-1 gap-4">
        {children}
      </ul>
    </section>
  );
}
