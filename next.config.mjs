/** @type {import('next').NextConfig} */
const isGHPages = process.env.GITHUB_ACTIONS === "true";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: isGHPages ? "/portfolio" : "",
  assetPrefix: isGHPages ? "/portfolio/" : "",
};

export default nextConfig;
