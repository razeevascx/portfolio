import { Geist_Mono, Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Metadata, Viewport } from "next";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Databuddy } from "@databuddy/sdk/react";
import "./globals.css";
import { Toaster } from "@/components/hangry-ui/components/toast";
import { NoiseOverlay } from "@/components/background/Nebula";
import { socialLinks } from "@/lib/constants";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#000000",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://razeev.com"),
  title: {
    default: "Rajeev Puri",
    template: "%s",
  },
  description:
    "Rajeev Puri, also known as razeevascx and razeevpuree, is a London-based software engineer. Explore his Next.js, React, and TypeScript projects and articles.",
  keywords: [
    // Core Roles
    "Software Engineer London",
    "Full Stack Developer UK",
    "Product Engineer",
    "Next.js Expert",
    "React Developer",
    "TypeScript Architect",

    // Tech Stack (High Demand)
    "Node.js",
    "PostgreSQL",
    "Supabase",
    "AWS Lambda",
    "Docker",
    "Python Automation",
    "Mainframe Technologies",
    "IBM Z Xplore",

    // Methodologies & Concepts
    "System Architecture",
    "UI/UX Design",
    "Database Optimization",
    "Cloud DevOps",
    "CI/CD",
    "Agile Development",
    "Web Performance Optimization",

    // Niche / Emerging
    "AI Integration",
    "Passwordless Authentication",
    "Fintech Development",
    "Scalable SaaS",
  ],
  authors: [{ name: "Rajeev Puri", url: "https://razeev.com" }],
  creator: "Rajeev Puri",
  category: "technology",
  icons: {
    icon: "/logo.svg",
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://razeev.com",
    siteName: "Rajeev Puri",
    title: "Rajeev Puri",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajeev Puri",
    creator: "@razeevascx",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://razeev.com/#person",
      name: "Rajeev Puri",
      alternateName: ["razeevascx", "razeevpuree"],
      url: "https://razeev.com",
      image: "https://avatars.githubusercontent.com/u/154011772?v=4",
      jobTitle: "Software Engineer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "London",
        addressCountry: "UK",
      },
      description:
        "Full-stack Software Engineer based in London, UK, specializing in Next.js, React, TypeScript, and scalable Cloud Architecture. Expert in building high-performance web applications and system design.",
      email: "contact@razeev.com",
      sameAs: socialLinks.map((link) => link.url).filter((url) => url.startsWith("https://")),
      knowsAbout: [
        "Software Development",
        "React",
        "Next.js",
        "TypeScript",
        "Full-Stack Web Development",
        "AWS Cloud",
        "PostgreSQL",
        "System Architecture",
        "UI/UX Design",
        "DevOps",
        "Python Automation",
        "IBM Z Mainframe",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://razeev.com/#website",
      url: "https://razeev.com",
      name: "Rajeev Puri Portfolio",
      alternateName: "razeevascx",
      description:
        "Official portfolio of Rajeev Puri (razeevascx), a London-based software engineer building Next.js, React, and TypeScript applications.",
      publisher: { "@id": "https://razeev.com/#person" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.className}`}>
      <head>
        <script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`antialiased font-sans dark selection:bg-primary/40`}>
        <Navbar />
        <NoiseOverlay />

        {children}
        <Footer />
        <Suspense fallback={null}>
          <Toaster />
        </Suspense>
        <Analytics />
        <SpeedInsights />
         <Databuddy
        clientId="cc8ae8ec-22cb-437d-a43b-24b73259417f"
        trackHashChanges={true}
        trackAttributes={true}
        trackOutgoingLinks={true}
        trackInteractions={true}
        trackWebVitals={true}
      />
      </body>
    </html>
  );
}
