/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `next build` writes plain HTML/CSS/JS to ./out,
  // which Cloudflare Workers serves as static assets. No server needed.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: false,
};

export default nextConfig;
