/** @type {import('next').NextConfig} */

// GitHub Pages serves the site under a repository sub-path (e.g. /Seoul/).
// For local preview with `next dev` the basePath is intentionally empty so the
// site works at http://localhost:3000/. Set NEXT_PUBLIC_BASE_PATH when building
// for GitHub Pages (the deploy workflow does this automatically).
const repoBasePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'upload.wikimedia.org' },
      { protocol: 'https', hostname: 't1.daumcdn.net' },
      { protocol: 'https', hostname: 'pstatic.xn--3e0b707e' },
    ],
  },
  basePath: repoBasePath,
  assetPrefix: repoBasePath,
  trailingSlash: true,
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
