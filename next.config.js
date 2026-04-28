/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['res.cloudinary.com', 'localhost', 'm.media-amazon.com'],
  },
  experimental: {
    serverActions: true,
  },
}

module.exports = nextConfig