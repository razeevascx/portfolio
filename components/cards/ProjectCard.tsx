import ProjectCardFrame from "./ProjectCardFrame";
import { Lightbox } from "@/components/hangry-ui/components/lightbox";
import Image from "next/image";
import {
  ReactLight,
  Nodejs,
  Python,
  Docker,
  Redux,
  TailwindCSS,
  MotionDark,
  Vite,
  Java,
  TypeScript,
  Nextjs,
  Supabase,
  Vue,
  MongoDBDark,
} from "@ridemountainpig/svgl-react";
import { Database } from "lucide-react";

interface TechItem {
  id: string;
  icon: React.ReactNode;
}

function renderTechIcon(name: string) {
  const normalized = name.trim().toLowerCase();

  if (normalized === "next.js" || normalized === "nextjs") {
    return <Nextjs width={24} height={24} className="text-[#000000] dark:text-white" />;
  }
  if (normalized === "react") {
    return <ReactLight width={24} height={24} className="text-[#61DAFB]" />;
  }
  if (normalized === "tailwind css" || normalized === "tailwind") {
    return <TailwindCSS width={24} height={24} className="text-[#06B6D4]" />;
  }
  if (normalized === "typescript") {
    return <TypeScript width={24} height={24} className="text-[#3178C6]" />;
  }
  if (normalized === "framer motion") {
    return <MotionDark width={24} height={24} className="text-[#0055FF]" />;
  }
  if (normalized === "python") {
    return <Python width={24} height={24} className="text-[#3776AB]" />;
  }
  if (normalized === "docker") {
    return <Docker width={24} height={24} className="text-[#2496ED]" />;
  }
  if (normalized === "supabase") {
    return <Supabase width={24} height={24} className="text-[#3ECF8E]" />;
  }
  if (normalized === "java") {
    return <Java width={24} height={24} className="text-[#ED8B00]" />;
  }
  if (normalized === "database") {
    return <Database size={24} className="text-[#4DB33D]" />;
  }
  if (normalized === "node.js" || normalized === "nodejs") {
    return <Nodejs width={24} height={24} className="text-[#339933]" />;
  }
  if (normalized === "mongodb") {
    return <MongoDBDark width={24} height={24} className="text-[#47A248]" />;
  }
  if (normalized === "express") {
    return <Nodejs width={24} height={24} className="text-white" />;
  }
  if (normalized === "redux") {
    return <Redux width={24} height={24} className="text-[#764ABC]" />;
  }
  if (normalized === "vite") {
    return <Vite width={24} height={24} className="text-[#646CFF]" />;
  }
  if (normalized === "vue") {
    return <Vue width={24} height={24} className="text-[#4FC08D]" />;
  }

  return <Database size={24} className="text-slate-300" />;
}

interface ProjectProps {
  title: string;
  description: string;
  link: string;
  tech: Record<string, TechItem | undefined>;
  image?: string;

}

const Project = ({
  title,
  description,
  link,
  tech,
  image,
}: ProjectProps) => {
  const imageSrc = image || "https://assests.rajeevpuri.com.np/site/sample.webp";

  return (
    <ProjectCardFrame>
      <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-[2.2fr_1fr] md:items-stretch">
        <div className="min-w-0 bg-muted/20">
          <Lightbox
            src={imageSrc}
            alt={`Screenshot of ${title} project`}
            caption={title}
            className="block w-full cursor-zoom-in border-0 bg-transparent p-0 hover:bg-transparent focus-visible:outline-2 focus-visible:outline-ring"
          >
            <Image
              src={imageSrc}
              alt={`Screenshot of ${title} project`}
              width={800}
              height={450}
              sizes="(max-width: 768px) calc(100vw - 64px), (max-width: 1152px) 60vw, 768px"
              className="block h-auto max-h-[max(6rem,calc(90dvh-17rem))] w-full object-contain"
            />
          </Lightbox>
        </div>
        <header className="flex min-w-0 flex-col gap-2 md:h-full">
          <div className="space-y-2 md:flex md:flex-1 md:flex-col md:justify-center">
            <h3 className="line-clamp-2 wrap-anywhere text-xl font-semibold leading-tight tracking-tight text-foreground sm:text-2xl md:text-3xl">
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
              >
                {title}
              </a>
            </h3>
            <p className="wrap-anywhere text-xs leading-5 text-muted-foreground sm:text-sm sm:leading-6">
              {description}
            </p>
          </div>
          <div
            aria-label="Technologies"
            className="flex flex-wrap items-center gap-2 border-t border-border pt-3"
          >
            {Object.values(tech)
              .filter((item): item is TechItem => item !== undefined)
              .slice(0, 3)
              .map((item) => (
                <span
                  key={item.id}
                  title={item.id}
                  className="inline-flex size-9 items-center justify-center rounded-md bg-muted/30 [&>svg]:size-5"
                >
                  {item.icon ?? renderTechIcon(item.id)}
                  <span className="sr-only">{item.id}</span>
                </span>
              ))}
          </div>
        </header>
      </div>
    </ProjectCardFrame>
  );
};

export default Project;
