import { Suspense } from "react";
import { pageMetadata } from "@/lib/metadata";
import { boardUrl, createdBoard, getBoardPins, savedBoards } from "@/lib/pinterest";
import Image from "next/image";

export const metadata = pageMetadata(
  "Pins | Rajeev Puri",
  "Explore Rajeev Puri’s original pins and curated Pinterest boards on motion graphics, profile pictures, typography and design.",
  "/pins",
  "/opengraph-image.png",
);

const featured = new Set(["motion-graphics", "pfp"]);
const featuredBoards = savedBoards.filter(({ slug }) => featured.has(slug));
const moreBoards = savedBoards.filter(({ slug }) => !featured.has(slug));

export default function PinsPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 pt-8 md:pt-12">
      <h1 className="mb-6 text-4xl font-bold md:mb-8 md:text-5xl">Pins</h1>
      <section>
        <Suspense fallback={<PinGallerySkeleton />}>
          <PinGallery boards={[createdBoard]} eager />
        </Suspense>
      </section>
      <section className="mt-6 border-t border-border pt-6 md:mt-8 md:pt-8">
        <h2 className="mb-4 md:mb-6 text-3xl font-bold">Board by me</h2>
        <Suspense fallback={<PinGallerySkeleton />}>
          <PinGallery boards={featuredBoards} />
        </Suspense>
      </section>
      <section className="mt-6 border-t border-border pt-6 md:mt-8 md:pt-8">
        <h2 className="mb-4 md:mb-6 text-3xl font-bold">More boards by me</h2>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
          {moreBoards.map((board) => (
            <li key={board.slug}>
              <a href={boardUrl(board.slug)} className="group block rounded-md focus-visible:outline-primary">
                <div className="aspect-[3/2] overflow-hidden rounded-md bg-muted transition-opacity group-hover:opacity-85">
                  <Suspense fallback={<div className="size-full bg-foreground/10 motion-safe:animate-pulse" />}>
                    <BoardCover board={board} />
                  </Suspense>
                </div>
                <h3 className="mt-2 font-semibold">{board.name}</h3>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

async function BoardCover({ board }: { board: typeof createdBoard }) {
  const pins = await getBoardPins(board);
  if (!pins.length) return <span className="grid size-full place-items-center">View board ↗</span>;

  return (
    <div className="grid size-full grid-cols-[2fr_1fr] grid-rows-2 gap-0.5">
      {pins.slice(0, 3).map(({ id, image }) => (
        <Image
          key={id}
          src={image.url}
          alt=""
          width={image.width}
          height={image.height}
          unoptimized
          className="size-full min-h-0 object-cover first:row-span-2 only:col-span-2"
        />
      ))}
    </div>
  );
}

function PinGallerySkeleton() {
  return (
    <div role="status" className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5 lg:grid-cols-4">
      <span className="sr-only">Loading pins…</span>
      {Array.from({ length: 4 }, (_, index) => (
        <div key={index} className="aspect-[9/16] rounded-md bg-muted motion-safe:animate-pulse" />
      ))}
    </div>
  );
}

async function PinGallery({ boards, eager = false }: {
  boards: (typeof createdBoard)[];
  eager?: boolean;
}) {
  const pins = (await Promise.all(boards.map(getBoardPins))).flat();
  if (!pins.length) {
    return <p className="text-muted-foreground">Pins are unavailable right now.</p>;
  }

  return (
    <ul className="columns-2 gap-3 sm:columns-3 md:gap-5 lg:columns-4">
      {pins.map(({ id, image, title }, index) => (
        <li key={id} className="mb-3 break-inside-avoid md:mb-5">
          <a
            href={`https://uk.pinterest.com/pin/${id}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden rounded-md bg-muted transition-opacity hover:opacity-85 focus-visible:outline-primary"
          >
            <Image
              src={image.url}
              loading={eager && index === 0 ? "eager" : "lazy"}
              alt={title}
              width={image.width}
              height={image.height}
              unoptimized
              className="block h-auto w-full"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
