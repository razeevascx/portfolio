import Image from 'next/image';
import { Lightbox } from '@/components/hangry-ui/components/lightbox';

interface BlogPictureProps {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

export function BlogPicture({
  src,
  alt,
  caption,
  width = 800,
  height = 400,
  priority = false,
}: BlogPictureProps) {
  return (
    <figure className="my-8 md:my-12">
      <Lightbox
        src={src}
        alt={alt}
        caption={caption}
        className="block w-full cursor-zoom-in rounded-md border-0 bg-transparent p-0 hover:bg-transparent focus-visible:outline-2 focus-visible:outline-ring"
      >
        <div className="relative w-full overflow-hidden rounded-base border border-border">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            className="h-auto w-full object-cover"
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
          />
        </div>
      </Lightbox>
      {caption && (
        <figcaption className="text-center text-foreground-muted text-sm mt-4">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
