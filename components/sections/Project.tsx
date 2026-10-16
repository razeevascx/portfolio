import Items from "@/components/ui/Items";
import ProjectCard from "@/components/cards/ProjectCard";
import { getProjectData } from "@/lib/projectdata";
import ProjectScroll from "./ProjectScroll";

interface ProjectsProps {
  list?: number;
  isPage?: boolean;
}

export default async function Projects({ list = 4, isPage = false }: ProjectsProps) {
  const projects = (await getProjectData()).slice(0, list);

  return (
    <ProjectScroll
      heading={
        <Items
          Number="01"
          title="Projects"
          headingTag={isPage ? "h1" : "h2"}
          des="Explore a curated gallery of  projects designed to solve complex business challenges. Each case study demonstrates my expertise in building scalable web applications, optimizing for Core Web Vitals, and delivering high-performance digital solutions that drive user engagement."
        />
      }
    >
      {projects.map((project) => (
        <li key={project.title} className="w-full min-w-0 shrink-0 md:w-[62%]">
          <ProjectCard {...project} />
        </li>
      ))}
    </ProjectScroll>
  );
}
