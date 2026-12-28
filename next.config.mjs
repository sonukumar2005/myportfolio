/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export", // plain static files in ./out, hostable anywhere
  images: { unoptimized: true },
};

export default nextConfig;
