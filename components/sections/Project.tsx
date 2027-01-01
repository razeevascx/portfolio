import ProjectControls from "./ProjectControls";
import ProjectCard from "@/components/cards/ProjectCard";
import { getProjectData } from "@/lib/projectdata";

export default async function Projects() {
  const projects = await getProjectData();

  return (
    <section
      id="projects"
      aria-label="Projects"
      className="w-full scroll-mt-20 space-y-4 [--project-inset:max(1.25rem,calc((100%_-_72rem)_/_2_+_1.25rem))]"
    >
      <ul
        id="project-list"
        tabIndex={0}
        aria-label="Projects"
        className="ml-(--project-inset) md:pr-(--project-inset) flex snap-x snap-mandatory gap-4 overflow-x-auto motion-safe:scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-5"
      >
        {projects.map((project) => (
          <li key={project.title} className="min-w-0 shrink-0 basis-full snap-start md:basis-[72%] md:last:snap-end">
            <ProjectCard {...project} />
          </li>
        ))}
      </ul>
      <div className="flex justify-end pr-(--project-inset) empty:hidden">
        <ProjectControls />
      </div>
    </section>
  );
}
