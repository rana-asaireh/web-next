import {IFetchOptions} from '@bloovo/web-core/models';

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
	const globalErrorHandler = typeof window !== 'undefined' ? window.__kbFetchGlobalErrorHandler : null;

	const fetchUrl = `${baseApi}${url}`;

	const baseOptions: RequestInit = {
		headers: {
			'Content-Type': 'application/json',
			...options?.headers
		},
		method: options?.method || 'GET',
		...options
	};

	const response = await fetch(fetchUrl, baseOptions);
	const data = await response?.json();

	//Handle error responses
	if (!response.ok) {
		const errorData = {
			...data,
			status_code: data?.status_code || data?.status || response.status
		};

		if (globalErrorHandler) {
			return await globalErrorHandler<T>({
				fetchUrl,
				fetchOptions: baseOptions as IFetchOptions,
				errorData,
				apiPrefix: url.includes('auth'),
				url
			});
		}

		// Fallback if no global handler
		return Promise.reject(errorData);
	}

	return data;
};
