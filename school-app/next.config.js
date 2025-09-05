/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Allow serving images from /public
  images: {
    unoptimized: true
  }
};
module.exports = nextConfig;
