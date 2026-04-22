import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /**
   * Strict mode surfaces React lifecycle issues early in development.
   * Keep enabled for production-readiness.
   */
  reactStrictMode: true,

  /**
   * Path aliases are already configured in tsconfig.json.
   * Next.js picks them up automatically via the `paths` compiler option.
   */
};

export default nextConfig;
