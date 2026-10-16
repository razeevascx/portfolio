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
    title: "Rajeev Puri",
    description: "The portfolio of Rajeev Puri, also known as razeevascx and razeevpuree. Explore his software projects, technical articles, and profiles across the web.",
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
