import { getCredlyBadges } from "./credly";

export interface Certificate {
  name: string;
  issuer?: string;
  issued_at?: string;
  image_url?: string;
  issuerLogo?: boolean;
  url?: string;
}

// LinkedIn entries outside Credly. The three Next.js Learn URLs returned 404.
const additionalCertificates: Certificate[] = [
  {
    name: "Frontend Developer (React)",
    issuer: "HackerRank",
    issuerLogo: true,
    issued_at: "2026-10",
    image_url: "/certificates/hackerrank.jpg",
    url: "https://www.hackerrank.com/certificates/8ff1a326220b"
  },
  {
    name: "Docker Foundations Professional Certificate",
    issuer: "Docker, Inc",
    issued_at: "2026-09",
    image_url: "/certificates/docker.jpg",
    url: "https://www.linkedin.com/learning/certificates/1554e66c547516c3c8570d1f65353e1b1e453bbff66d7b7ce4528517da7317e0/"
  },
  {
    name: "Model Context Protocol: Advanced Topics",
    issuer: "Anthropic",
    issued_at: "2026-06",
    image_url: "/certificates/mcp-advanced.jpg",
    url: "https://verify.skilljar.com/c/eyc3ddp6pneu"
  },
  {
    name: "Introduction to Model Context Protocol",
    issuer: "Anthropic",
    issued_at: "2026-06",
    image_url: "/certificates/mcp.jpg",
    url: "https://verify.skilljar.com/c/3zuxctvthai7"
  },
  {
    name: "Next.js Pages Router Fundamentals",
    issuer: "Vercel",
    issuerLogo: true,
    issued_at: "2026-06",
    image_url: "/certificates/vercel.jpg"
  },
  {
    name: "Next.js App Router Fundamentals",
    issuer: "Vercel",
    issuerLogo: true,
    issued_at: "2026-06",
    image_url: "/certificates/vercel.jpg"
  },
  {
    name: "Next.js SEO Fundamentals",
    issuer: "Vercel",
    issuerLogo: true,
    issued_at: "2026-06",
    image_url: "/certificates/vercel.jpg"
  }
];

export async function getCertificates() {
  const badges = await getCredlyBadges().catch((error) => {
    console.error("Unable to load Credly badges", error);
    return [];
  });
  const certificates: Certificate[] = badges.map((badge) => ({
    name: badge.name,
    image_url: badge.image_url,
    issued_at: badge.issued_at?.slice(0, 10),
    url: `https://www.credly.com/badges/${badge.id}/public_url`,
  }));
  const names = new Set(certificates.map(({ name }) => name));
  certificates.push(...additionalCertificates.filter(({ name }) => !names.has(name)));
  return certificates.sort((a, b) => (b.issued_at ?? "").localeCompare(a.issued_at ?? ""));
}
