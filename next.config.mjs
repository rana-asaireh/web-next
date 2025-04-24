import createNextIntlPlugin from 'next-intl/plugin';
import { env } from 'process';
/** @type {import('next').NextConfig} */ /** @type {import('next').NextConfig} */

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');
const apiBaseUrl = new URL(env.NEXT_PUBLIC_API_SERVER);
// Used Split because URL.protocol returns either http:| https: and protocol is either http|https (without colon).
const [protocol,hostname] = [apiBaseUrl.protocol.split(':')[0],apiBaseUrl.hostname]

const nextConfig = {
	images: {
		remotePatterns: [{protocol,hostname}],
	},
	productionBrowserSourceMaps: false,
	experimental:{
		serverSourceMaps:false
	},

  async rewrites() {
    return [
      {
          source: `/be-api/:path*`, // get everything after /api/
          destination: `${env.NEXT_PUBLIC_API_SERVER}/:path*`, // send it to your API
      },
    ];
  },

};

export default withNextIntl(nextConfig);
