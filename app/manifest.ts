import { siteDescription } from "@/lib/metadata";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rajeev Puri - Software Engineer Portfolio",
    short_name: "Rajeev Puri",
    description: siteDescription,
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    theme_color: "#000000",
    background_color: "#020203",
    categories: ["business", "productivity", "developer tools"],
    dir: "ltr",
    lang: "en-GB",
    prefer_related_applications: false,
    related_applications: [],
    screenshots: [
      {
        src: "/opengraph-image.png",
        type: "image/png",
        sizes: "1200x630",
        form_factor: "wide",
      },
    ],
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    protocol_handlers: [
      {
        protocol: "web+portfolio",
        url: "/?ref=%s",
      },
    ],
  };
}
