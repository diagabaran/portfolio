/** @type {import('next').NextConfig} */
const nextConfig = {
  // The whole site is statically exported to the `out` folder,
  // so it can be hosted anywhere (Vercel, GitHub Pages, Netlify...).
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
