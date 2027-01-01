import CertificateCard from "@/components/cards/CertificateCard";
import { getCertificates } from "@/lib/certificates";
import Projects from "@/components/sections/Project";
import FAQ from "@/components/sections/FAQ";
import Hero from "@/components/sections/Hero";
import { pageMetadata, siteDescription } from "@/lib/metadata";
import { Suspense } from "react";

export const metadata = pageMetadata(
  "Rajeev Puri | Software Engineer",
  siteDescription,
  "/",
  "/opengraph-image.png",
);

export default function Home() {
  return (
    <main className="space-y-20 pt-12 pb-10 md:space-y-28 md:pt-20 md:pb-16">
      <Hero />
      <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-6xl scroll-mt-20 px-5">
        <h2 id="projects-title" className="mb-7 text-3xl font-bold tracking-tight md:mb-10 md:text-5xl">Projects</h2>
        <Suspense fallback={<ProjectsSkeleton />}>
          <Projects />
        </Suspense>
      </section>
      <Suspense fallback={null}>
        <Certificates />
      </Suspense>
      <FAQ />
    </main>
  );
}

function ProjectsSkeleton() {
  return (
    <div
      role="status"
      className="motion-safe:animate-pulse"
    >
      <span className="sr-only">Loading projects…</span>
      <div className="space-y-12 md:space-y-20">
        {[0, 1].map((index) => (
          <div key={index}>
            <div className="aspect-[16/10] rounded-md bg-muted" />
            <div className="mt-3 h-6 w-2/5 rounded-md bg-muted md:h-7" />
          </div>
        ))}
      </div>
    </div>
  );
}

async function Certificates() {
  const certificates = await getCertificates();

  return (
    <section id="certificates" aria-labelledby="certificates-title" className="mx-auto max-w-6xl scroll-mt-20 px-5">
      <h2 id="certificates-title" className="mb-7 text-3xl font-bold tracking-tight md:mb-10 md:text-5xl">
        Certificates
      </h2>
      <ul className="flex snap-x snap-mandatory gap-6 md:gap-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {certificates.map((certificate) => (
          <li key={certificate.url ?? certificate.name} className="w-[min(100%,32rem)] shrink-0 snap-start">
            <CertificateCard item={certificate} />
          </li>
        ))}
      </ul>
    </section>
  );
}
