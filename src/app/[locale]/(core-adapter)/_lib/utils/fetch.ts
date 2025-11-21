import {getApiServerUrl} from './api-config';

/**
 * @warning PLEASE DONT USE THIS FUNCTION IN CLIENT SIDE, USE useKbFetch/JB-FETCH HOOK INSTEAD
 * Fetches data from the API.
 *
 * @param url - The endpoint URL to fetch data from (e.g., '/users').
 * @param options - Optional request options (e.g., method, headers, body).
 * @returns A promise that resolves with the JSON response from the API.
 * @throws Will throw an error if the fetch request fails or if the response cannot be parsed as JSON.
 *
 * Uses environment-aware URL selection:
 * - Server: Uses internal Kubernetes service URL (NEXT_PRIVATE_API_SERVER) to avoid hairpin NAT
 * - Client: Uses public URL (NEXT_PUBLIC_API_SERVER)
 */
export const fetchServerApi = async <T>({
	url,
	options = {},
	baseApi
}: {
	url: string;
	options?: RequestInit;
	baseApi?: string;
}): Promise<T> => {
	// Use provided baseApi, or select appropriate one based on context
	const apiServer = baseApi || getApiServerUrl();
	try {
		const baseOptions: RequestInit = {
			headers: {
				'Content-Type': 'application/json',
				...options?.headers
			},
			method: options?.method || 'GET',
			...options
		};
		const response = await fetch(`${apiServer}${url}`, baseOptions);

		return await response?.json();
	} catch (error) {
		// Re-throw the error to be handled by the caller
		throw error;
	}
};
