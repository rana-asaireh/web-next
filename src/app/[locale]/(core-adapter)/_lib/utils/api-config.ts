/**
 * Centralized API configuration that selects appropriate URLs based on execution context.
 *
 * This utility solves the hairpin NAT issue in Kubernetes deployments where
 * server-side rendering (SSR) cannot reach the external API URL.
 *
 * - Server: Uses internal Kubernetes service URL (NEXT_PRIVATE_API_SERVER)
 * - Client: Uses public URL (NEXT_PUBLIC_API_SERVER)
 */

// Detect if code is running on server
const isServer = typeof window === 'undefined';

// Environment variables
const publicApiServer = process.env.NEXT_PUBLIC_API_SERVER;
const internalApiServer = process.env.NEXT_PRIVATE_API_SERVER;

/**
 * Get the appropriate API server URL based on execution context.
 *
 * On server: Uses internal Kubernetes service URL to avoid hairpin NAT issues.
 * On client: Uses public URL (requests go through Next.js rewrites).
 *
 * @returns The API server URL with /api suffix (e.g., "http://api.svc:8001" or "https://domain.com/api")
 */
export const getApiServerUrl = (): string => {
	if (isServer) {
		// On server, prefer internal service URL if available
		return internalApiServer || publicApiServer || '';
	}
	// On client, always use public URL
	return publicApiServer || '';
};

/**
 * Get the base URL without the /api suffix.
 * Useful for socket.io connections and other non-API endpoints.
 *
 * @returns The base URL without /api suffix
 */
export const getApiBaseUrl = (): string => {
	const apiUrl = getApiServerUrl();
	// Remove /api suffix if present
	return apiUrl.replace(/\/api$/, '');
};
