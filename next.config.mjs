/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  // A second lockfile further up the disk otherwise confuses Next about where the project starts.
  turbopack: { root: import.meta.dirname },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
