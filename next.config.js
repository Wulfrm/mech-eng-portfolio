/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    mdxRs: false,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },
  transpilePackages: ['next-mdx-remote'],
}

const withNextContentlayer = require('next-contentlayer').default

module.exports = withNextContentlayer(nextConfig)