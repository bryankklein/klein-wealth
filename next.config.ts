import type {NextConfig} from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {protocol: 'https', hostname: 'cdn.sanity.io'},
    ],
  },
  // The team page moved to /about in the 2026 redesign. Permanent, so Google
  // carries the old page's ranking over to the new address.
  async redirects() {
    return [{source: '/team', destination: '/about', permanent: true}]
  },
}

export default nextConfig
