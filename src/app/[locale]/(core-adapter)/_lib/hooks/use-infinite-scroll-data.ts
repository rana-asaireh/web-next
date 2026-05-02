'use client';

import {useInfiniteScrollData as useInfiniteScrollDataCore} from '@bloovo/web-core/hooks';
import {IUseInfiniteScrollDataPayload, IUseInfiniteScrollDataResponse} from '@bloovo/web-core/models';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
/**
 * Custom hook for handling infinite scroll with lazy loading using SWR.
 * It provides paginated data, initial loading state, and a function to fetch more data when needed.
 *
 * @param {string} api - The base URL for the API endpoint.
 * @param {boolean} isPageCollection - Flag to indicate that I want the data return as a collection of pages.
 * @param {IFetchOptions} httpOptions - Optional HTTP configuration for requests (e.g., method, headers).
 * @param {ISWROptions} swrOptions - Optional SWR configuration for caching and revalidation behavior.
 * @param {boolean} shouldHitApi -- Boolean used to not hit API.
 * @returns {IUseInfiniteScrollDataResponse<unknown>} - An object containing the fetched data and any error that occurred.
 *
 * @example
 * // Example usage:
    const {
        paginatedData,
        isLoadingPaginatedData,
        isInitialLoading,
        loadMoreData,
        mutateCache
    } = useInfiniteScrollData<INotification>({
        api: apiUrl,
    });
 */

const useInfiniteScrollData = <T>({
	api,
	isPageCollection = false,
	httpOptions = {},
	swrOptions = {},
	shouldHitApi = true,
	pageLimit = 10
}: Omit<IUseInfiniteScrollDataPayload, 'SWRConfig'>): IUseInfiniteScrollDataResponse<T> => {
	return useInfiniteScrollDataCore<T>({
		api,
		isPageCollection,
		httpOptions,
		swrOptions,
		shouldHitApi,
		pageLimit,
		SWRConfig
	});
};

export default useInfiniteScrollData;
