export default function manifest() {
  return {
    name: "The Dragon News",
    short_name: "Dragon News",
    description: "Independent reporting from around the world.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#b51212",
    icons: [{ src: "/icon.png", sizes: "707x666", type: "image/png" }],
  };
}
