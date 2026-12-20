/** @type {import('next').NextConfig} */
const nextConfig = {
  // Same URLs as the original site: /collection/, /faq/ ...
  trailingSlash: true,
  reactStrictMode: true,
  async redirects() {
    return [{ source: "/art-of-mixing", destination: "/everiq-labs/", permanent: true }];
  },
};

export default nextConfig;
