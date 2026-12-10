const withNextIntl = require('next-intl/plugin')('./i18n/request.ts');

/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  reactStrictMode: true,
  sassOptions: {
    quietDeps: true
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'storage.example.com'
      }
    ]
  }
};

module.exports = withNextIntl(nextConfig);
