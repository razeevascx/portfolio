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
        />
      }
    >
      {projects.map((project) => (
        <li key={project.title} className="min-w-0">
          <ProjectCard {...project} />
        </li>
      ))}
    </ProjectScroll>
  );
}
