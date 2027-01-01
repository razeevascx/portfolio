import Image from "next/image";
import ProjectImage from "./ProjectImage";
import Link from "next/link";
import type { Project } from "@/lib/constants";

export default function ProjectCard({ slug, title, image, logo }: Project) {
  return (
    <Link
      href={`/case-studies/${slug}`}
      aria-label={`${title} case study`}
      className="group block rounded-lg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
    >
      <div className="aspect-[16/10] overflow-hidden rounded-lg bg-muted">
        {image ? (
          <ProjectImage
            slug={slug}
            src={image}
            alt=""
            className="block size-full object-cover object-top"
          />
        ) : (
          <div aria-hidden className="grid size-full place-items-center text-6xl">
            {logo ? (
              <Image src={logo} alt="" width={160} height={160} unoptimized className="w-1/5 object-contain" />
            ) : title.charAt(0).toUpperCase()}
          </div>
        )}
      </div>
      <h3 className="mt-3 flex items-center gap-2.5 text-xl font-medium leading-tight tracking-tight transition-colors group-hover:text-primary md:text-2xl">
        {image && logo && (
          <Image
            src={logo}
            alt=""
            width={28}
            height={28}
            unoptimized
            className={`size-6 shrink-0 object-contain md:size-7 ${slug === "grotesk-icons" ? "dark:invert" : ""}`}
          />
        )}
        {title}
      </h3>
    </Link>
  );
}
