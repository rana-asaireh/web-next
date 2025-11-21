import createNextIntlPlugin from 'next-intl/plugin';
import {env} from 'process';

/** @type {import('next').NextConfig} */
const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const apiBaseUrl = new URL(env.NEXT_PUBLIC_API_SERVER);
const internalApiBaseUrl = new URL(env.NEXT_PUBLIC_INTERNAL_API_SERVER);

const nextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: apiBaseUrl.protocol.split(':')[0],
				hostname: apiBaseUrl.hostname
			},
			{
				protocol: internalApiBaseUrl.protocol.split(':')[0],
				hostname: internalApiBaseUrl.hostname,
				...(internalApiBaseUrl.port && {port: internalApiBaseUrl.port})
			},
			{
				protocol: 'https',
				hostname: 'oci-staging.hyrddsa.com'
			},
			{
				protocol: 'http',
				hostname: 'api.hyrdd.svc.cluster.local:8001'
			}
		]
	},
	productionBrowserSourceMaps: false,
	experimental: {
		serverSourceMaps: false,
		staleTimes: {
			// Cache dynamic pages (with server data) for 30 seconds
			// Improves back/forward navigation without showing very stale data
			dynamic: 30,
			// Cache static pages (without server data) for 3 minutes
			static: 180
		}
	},
	async headers() {
		// TODO:: added for nginx and will be remove later all headers method
		return [
			{
				// Apply CORS headers to all routes
				source: '/(.*)',
				headers: [
					{
						key: 'Access-Control-Allow-Origin',
						value: '*'
					},
					{
						key: 'Access-Control-Allow-Methods',
						value: 'GET, POST, PUT, DELETE, OPTIONS'
					},
					{
						key: 'Access-Control-Allow-Headers',
						value: '*'
					}
				]
			}
		];
	},
	async rewrites() {
		return [
			{
				source: `/be-api/:path*`, // get everything after /api/
				destination: `${env.NEXT_PUBLIC_INTERNAL_API_SERVER}/:path*` // send it to your API
			}
		];
	}
};

export default withNextIntl(nextConfig);
