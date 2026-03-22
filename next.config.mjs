/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Hosted builds often fail on ESLint; set ENFORCE_ESLINT_BUILD=1 to fail the build on lint errors.
  eslint: {
    ignoreDuringBuilds: process.env.ENFORCE_ESLINT_BUILD !== '1',
  },
};

export default nextConfig;
