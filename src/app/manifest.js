import { SITE } from "@/lib/site";

export default function manifest() {
  return {
    name: SITE.name,
    short_name: SITE.shortName,
    description: "Independent reporting from around the world.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#b51212",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
