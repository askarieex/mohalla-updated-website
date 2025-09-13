/** @type {import('next').NextConfig} */

const nextConfig = {
  output: 'export', // Generate static HTML files
  images: {
    unoptimized: true, // Required for static export
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  trailingSlash: true, // Add trailing slashes to URLs
  distDir: 'out', // Output to out directory for static hosting
};

export default nextConfig; 