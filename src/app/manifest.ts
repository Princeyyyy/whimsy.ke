import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} — ${siteConfig.slogan}`,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#EC75A7",
    icons: [
      {
        src: "/brand/logo-cream.svg?v=2",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/brand/logo-espresso.svg?v=2",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/brand/whimsy-favicon.jpg?v=2",
        sizes: "512x512",
        type: "image/jpeg",
      },
    ],
  };
}
