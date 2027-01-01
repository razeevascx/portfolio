import { projectPreviewUrl } from "@/lib/project-preview";
import Image from "next/image";

type Props = {
  src: string;
  slug: string;
  alt: string;
  className: string;
  loading?: "eager" | "lazy";
};

export default function ProjectImage({ alt, src, slug, ...props }: Props) {
  return (
    <Image
      {...props}
      src={projectPreviewUrl(slug, src)}
      alt={alt}
      width={1600}
      height={900}
      sizes="(min-width: 1152px) 1112px, calc(100vw - 40px)"
    />
  );
}
