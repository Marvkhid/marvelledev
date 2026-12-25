/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Screenshots are compressed JPGs served straight from /public, so the site
  // does not depend on a hosted image optimiser or its monthly quota.
  images: { unoptimized: true },
  async redirects() {
    return [
      { source: '/why-a-website', destination: '/services', permanent: true },
      { source: '/referral', destination: '/contact', permanent: true },
      { source: '/cv', destination: '/about', permanent: true },
    ];
  },
  async headers() {
    return [{
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }];
  },
};
export default nextConfig;
