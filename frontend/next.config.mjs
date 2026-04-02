import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: path.join(__dirname, '../'),
  // Forward /api/* requests to the Express BFF in development.
  // In production, set BFF_INTERNAL_URL to the BFF service URL.
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${process.env.BFF_INTERNAL_URL || 'http://localhost:5000'}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
