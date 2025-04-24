import useSWR from 'swr';
import {jbFetch} from '@core/utils/http/jb-fetch';
import {
	IUseJbFetchPayload,
	UseJbFetchResponse
} from '@core/models/http/http.interface';
import {HttpResponseStatus} from '@core/models/http/http.enum';

/**
 * Fetches data from the specified URL using core JB Fetch utility.
 * This custom hooks will be for get request on client side, if we are not able to do the request on server side
 *
 * @param {string} url - The URL to fetch data from.
 * @param {IFetchOptions} options - Additional options for the fetch request.
 * @param shouldHitApi - Boolean used to not hit API.
 * @param swrOptions - SWR additional Options.
 * @returns {UseJbFetchResponse<unknown>} - An object containing the fetched data and any error that occurred.
 */

const useJbFetch = <T>({
	url,
	options = {},
	shouldHitApi = true,
	swrOptions
}: IUseJbFetchPayload): UseJbFetchResponse<T> => {
	const {method = 'GET', body} = options;

	const fetcher = async (url: string) => {
		return await jbFetch<T>(url, {body, method});
	};

	const {data, error, isLoading, mutate} = useSWR(
		shouldHitApi ? url : false,
		fetcher,
		{
			revalidateOnFocus: false,
			revalidateIfStale: false, // to prevent revalidate if there is cached data
			onErrorRetry: (error) => {
				// Never retry fetch on 404 or 400.
				const {NOT_FOUND, BAD_REQUEST} = HttpResponseStatus;
				if ([NOT_FOUND, BAD_REQUEST].includes(error.status)) return;
			},
			...swrOptions
		}
	);

	return {data, error, isLoading, mutate};
};

export default useJbFetch;
