import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Standalone output: minimal bundle for VPS (run with node server.js).
  output: 'standalone',
  transpilePackages: ['@altura/ui'],
  allowedDevOrigins: ['local-origin.dev', '*.local-origin.dev', '*', 'https://*.trycloudflare.com'],
  experimental: {
    // optimizePackageImports: ["tailwindcss"],
    serverActions: {
      allowedOrigins: [
        'local-origin.dev',
        '*.local-origin.dev',
        '*',
        'https://*.trycloudflare.com',
      ],
    },
  },
  serverExternalPackages: ['tailwindcss'],
};

export default nextConfig;
