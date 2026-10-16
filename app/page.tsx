import Projects from "@/components/sections/Project";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://razeev.com",
  },
  openGraph: {
    title: "Rajeev Puri | Software Engineer",
    description: "Software Engineer based in London, UK, specializing in Next.js, React, and Full-Stack Development. Building high-performance web applications, scalable system architectures, and secure cloud infrastructure.",
    url: "https://razeev.com",
    type: "website",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <About/>
      <Contact />
    </>
  );
}
