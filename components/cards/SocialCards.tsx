import { socialLinks } from "@/lib/constants";
import Image from "next/image";
import styles from "./SocialCards.module.css";

// Verified Code 128 patterns for the two displayed handles.
const barcodePatterns: Record<string, string> = {
  "@razeevascx": "110100100001100011011010010011110100101100001101111011010110010000101100100001111010010010010110000101111001001000010110011110010010100001100101100011101011",
  "razeevascx": "1101001000010010011110100101100001101111011010110010000101100100001111010010010010110000101111001001000010110011110010010111101011101100011101011"
};

function UsernameBarcode({ username }: { username: string }) {
  const bits = barcodePatterns[username];
  if (!bits) return null;
  // Keep ten blank modules on either side for scanners.
  const width = bits.length + 20;
  return (
    <svg
      aria-hidden="true"
      className={styles.barcode}
      style={{ transform: `translateX(-${(10 / width) * 100}%)` }}
      viewBox={`-10 0 ${width} 30`}
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
    >
      {Array.from(bits.matchAll(/1+/g), ({ index, 0: bars }) => (
        <rect key={index} x={index} y="3" width={bars.length} height="24" />
      ))}
    </svg>
  );
}

export default function SocialCards({ names }: { names?: string[] }) {
  const cards = names
    ? socialLinks.filter(({ name }) => names.includes(name))
    : socialLinks;

  return (
    <div className={names ? styles.compact : styles.gallery}>
      {cards.map(({ name, username, icon, url }) => (
        <a
          key={name}
          href={url}
          target={name === "Mail" ? undefined : "_blank"}
          rel={name === "Mail" ? undefined : "noopener noreferrer"}
          aria-label={name}
          className={name === "Mail" ? styles.contact : styles.profile}
        >
          {name === "Mail" ? (
            <>
              <span aria-hidden="true" className={styles.envelope}>{icon}</span>
              <h2>{username}</h2>
              <p>Product Engineer</p>
            </>
          ) : (
            <>
              <Image
                src={`/card/${name.toLowerCase()}.jpg`}
                alt=""
                width={200}
                height={200}
                className="mb-[3cqw] size-[18cqw] rounded-[2cqw] object-cover"
              />
              <h2 className="text-[4.6cqw] font-semibold tracking-tight">Rajeev Puri</h2>
              <p className="text-black/65 dark:text-white/75">{username}</p>
              {username && <UsernameBarcode username={username} />}
              <p className="mt-auto">Product Engineer</p>
              <span aria-hidden="true" className={styles.logo}>
                {icon}
              </span>
            </>
          )}
        </a>
      ))}
    </div>
  );
}
