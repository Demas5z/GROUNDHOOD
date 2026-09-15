/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      // dibesarkan agar bisa upload video background dari admin
      bodySizeLimit: '50mb',
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
}

module.exports = nextConfig
