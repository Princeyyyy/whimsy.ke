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
        src: "/brand/whimsy-favicon.jpg",
        sizes: "512x512",
        type: "image/jpeg",
      },
    ],
  };
}
