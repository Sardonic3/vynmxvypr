/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Emit a fully static site to ./out so it can be served by any static host
  // (Cloudflare Pages, Netlify, GitHub Pages, S3, etc.) with no server runtime.
  // The cart and demo checkout run entirely in the browser, so no server is needed.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
