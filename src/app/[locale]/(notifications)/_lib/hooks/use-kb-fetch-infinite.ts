import {kbFetch} from '@core/utils/http/kb-fetch';
import {
	IUseKbFetchInfiniteResponse,
	IUseKbFetchPayloadInfinite
} from '@core/models/http/http.interface';
import {getDefaultSharedKbFetchOptions} from '../utils/http/fetch-helpers';

/**
 * Fetches paginated data from the specified URL using core JB Fetch Infinite utility.
 * @param {SWRInfiniteKeyLoader<T>} getApiUrl - Unique key for each page of data (used by SWR for caching and revalidation).
 * @param {IFetchOptions} options - Additional options for the fetch request.
 * @param {ISWROptions} swrOptions - SWR additional Options.
 * @param {boolean} shouldHitApi - Boolean used to not hit API.
 * @param {SWRInfiniteHook<unknown>} useSWRInfinite - useSWRInfinite hook.
 * @returns {IUseKbFetchInfiniteResponse<unknown>} - An object containing the fetched data and any error that occurred.
 */

export const useKbFetchInfinite = <T>({
	getApiUrl,
	options = {},
	shouldHitApi = true,
	swrOptions,
	useSWRInfinite
}: IUseKbFetchPayloadInfinite<T>): IUseKbFetchInfiniteResponse<T> => {
	const {method = 'GET', body} = options;

	const fetcher = async (key: [string, ...string[]]) => {
		// Extract the API endpoint URL from the key array.
		// In SWRInfinite, the key typically contains [URL,pageNumber] for caching and pagination.
		const url = key?.[0];

		return await kbFetch<T>(url, {body, method});
	};

	const {data, error, isLoading, size, mutate, setSize, isValidating} =
		useSWRInfinite<T>(
			shouldHitApi ? getApiUrl : () => null,
			fetcher,
			getDefaultSharedKbFetchOptions({swrOptions})
		);

	return {data, error, isLoading, size, mutate, setSize, isValidating};
};
