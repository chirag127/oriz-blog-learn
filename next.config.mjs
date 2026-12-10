// Static export served by an assets-only Cloudflare Worker at oriz.in/blog/learn/.
// basePath must equal assets.base_path in wrangler.jsonc.
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/blog/learn',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // radix-ui (inside @chirag127/layout) is an umbrella barrel; without this every page ships all of Radix.
  experimental: {
    optimizePackageImports: ['radix-ui', 'lucide-react'],
  },
};

export default nextConfig;
