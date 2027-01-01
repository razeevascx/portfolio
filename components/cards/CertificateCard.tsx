import Image from "next/image";
import type { Certificate } from "@/lib/certificates";

export default function CertificateCard({ item }: { item: Certificate }) {
  const date = item.issued_at;

  const content = (
    <>
      <div className="aspect-[16/10] overflow-hidden rounded-md bg-muted">
        {item.image_url ? (
          <Image
            src={item.image_url}
            alt=""
            width={320}
            height={320}
            className={item.issuerLogo
              ? "mx-auto h-full w-28 object-contain"
              : "size-full object-contain p-5 md:p-7"}
          />
        ) : (
          <span aria-hidden className="grid size-full place-items-center text-6xl">{item.name.charAt(0)}</span>
        )}
      </div>
      <h3 className="mt-3 text-xl font-medium leading-tight tracking-tight transition-colors group-hover:text-primary md:text-2xl">
        {item.name}
      </h3>
      {date && (
        <time dateTime={date} className="mt-1 block text-sm text-muted-foreground">
          {item.issuer && `${item.issuer} · `}
          {new Date(date).toLocaleDateString("en-GB", {
            day: date.length === 10 ? "numeric" : undefined,
            month: "short",
            year: "numeric",
            timeZone: "UTC",
          })}
        </time>
      )}
    </>
  );

  if (!item.url) return <div>{content}</div>;

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-md focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
    >
      {content}
    </a>
  );
}
