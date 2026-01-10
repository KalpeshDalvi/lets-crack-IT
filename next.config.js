/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  // Optimize for production
  poweredByHeader: false,
  compress: true,
}

module.exports = nextConfig
