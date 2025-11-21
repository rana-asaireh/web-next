/**
 * @warning PLEASE DONT USE THIS FUNCTION IN CLIENT SIDE, USE useKbFetch/JB-FETCH HOOK INSTEAD
 * Fetches data from the API.
 *
 * @param url - The endpoint URL to fetch data from (e.g., '/users').
 * @param options - Optional request options (e.g., method, headers, body).
 * @returns A promise that resolves with the JSON response from the API.
 * @throws Will throw an error if the fetch request fails or if the response cannot be parsed as JSON.
 */
export const fetchServerApi = async <T>({
	url,
	options = {},
	baseApi = process.env.NEXT_PUBLIC_INTERNAL_API_SERVER
}: {
	url: string;
	options?: RequestInit;
	baseApi?: string;
}): Promise<T> => {
	try {
		const baseOptions: RequestInit = {
			headers: {
				'Content-Type': 'application/json',
				...options?.headers
			},
			method: options?.method || 'GET',
			...options
		};
		const response = await fetch(`${baseApi}${url}`, baseOptions);

		return await response?.json();
	} catch (error) {
		// eslint-disable-next-line no-console
		console.log('error from fetchServerApi=>', error);

		// Re-throw the error to be handled by the caller
		throw error;
	}
};
