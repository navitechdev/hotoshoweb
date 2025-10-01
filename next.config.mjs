/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Image optimization configuration
  images: {
    domains: ['images.unsplash.com'],
    formats: ['image/avif', 'image/webp'],
    // For static exports, disable image optimization
    unoptimized: true,
    // Enable modern image formats
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Enable static exports for static site generation
  output: 'export',

  // Add a trailing slash to all paths
  trailingSlash: true,

  // Change the output directory
  distDir: 'build',

  // Environment variables
  env: {
    SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'https://n-buryatii.ru',
  },
  // Add more configuration options as needed
};

export default nextConfig;
