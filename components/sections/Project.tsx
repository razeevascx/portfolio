import ProjectCard from "@/components/cards/ProjectCard";
import { getProjectData } from "@/lib/projectdata";

export default async function Projects() {
  const projects = await getProjectData();

  return (
    <ul id="project-list" className="space-y-12 md:space-y-20">
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectCard {...project} />
        </li>
      ))}
    </ul>
  );
}
