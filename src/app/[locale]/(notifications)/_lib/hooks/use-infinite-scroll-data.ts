import {useMemo} from 'react';
import {MutatorCallback} from 'swr';
import {IInfiniteDataResponse} from '../ui/components/models/elastic-search.interface';
import {
	IUseInfiniteScrollDataResponse,
	IUseInfiniteScrollDataPayload
} from '../models/http/http.interface';
import {useKbFetchInfinite} from './use-kb-fetch-infinite';

/**
 * Custom hook for handling infinite scroll with lazy loading using SWR.
 * It provides paginated data, initial loading state, and a function to fetch more data when needed.
 *
 * @param {string} api - The base URL for the API endpoint.
 * @param {boolean} isPageCollection - Flag to indicate that I want the data return as a collection of pages.
 * @param {IFetchOptions} httpOptions - Optional HTTP configuration for requests (e.g., method, headers).
 * @param {ISWROptions} swrOptions - Optional SWR configuration for caching and revalidation behavior.
 * @param {boolean} shouldHitApi -- Boolean used to not hit API.
 * @param {SWRInfiniteHook} useSWRInfinite - The SWR hook used for infinite data fetching.
 * @param {ISWRConfig} SWRConfig -- SWR configuration object.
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
export const useInfiniteScrollData = <T>({
	api,
	isPageCollection = false,
	httpOptions = {},
	swrOptions = {},
	shouldHitApi = true,
	SWRConfig
}: IUseInfiniteScrollDataPayload): IUseInfiniteScrollDataResponse<T> => {
	const [basePath, existingQueryString] = api.split('?');

	// Generate a unique key for each page of data (used by SWR for caching and revalidation)
	const getApiUrl = (
		pageIndex: number,
		previousPageData: IInfiniteDataResponse<T> | null
	) => {
		// Stop fetching if no more data exists
		if (previousPageData && !previousPageData?.docs?.length) return null;
		const pageNumber = pageIndex + 1;
		const searchParams = new URLSearchParams(existingQueryString || '');
		searchParams.set('page', pageNumber.toString());

		const path = `${basePath}?${searchParams.toString()}`;

		// Return key as [URL, pageNumber]
		return [path, pageNumber];
	};

	// Use SWR with custom fetcher (useJbFetch) to fetch paginated data
	const {data, isLoading, size, error, setSize, mutate, isValidating} =
		useKbFetchInfinite<IInfiniteDataResponse<T>>({
			getApiUrl,
			options: httpOptions,
			shouldHitApi,
			swrOptions: {
				revalidateFirstPage: false,
				...swrOptions
			},
			useSWRInfinite: SWRConfig?.useSWRInfinite
		});

	// Mutate (update) the cached paginated data manually
	const mutateCache = ({
		newData,
		revalidate = false // false means don't revalidate with the server
	}: {
		newData: IInfiniteDataResponse<T>[];
		revalidate?: boolean;
	}) => {
		if (mutate)
			mutate(
				newData as MutatorCallback<IInfiniteDataResponse<T>> &
					IInfiniteDataResponse<T>[],
				revalidate
			);
	};

	// Function to load the next page when scrolling
	const loadMoreData = () => {
		if (!Array.isArray(data) || isLoading) return;

		const currentPage = size ?? 1;
		const lastPage = data[currentPage - 1];
		if (!lastPage) return;

		const {docs = [], page = 1, pages = 1} = lastPage;
		if (!docs.length || page >= pages) return;

		if (setSize) setSize(currentPage + 1);
	};
	// Memoize paginatedData to stabilize its reference and avoid unnecessary recalculations,
	// Flatten the paginated data into a single array
	const paginatedData = useMemo(() => {
		if (isPageCollection) return;
		const {
			page = 1,
			total = 0,
			pages = 1,
			aggregation
		} = data?.[data.length - 1] ?? {};

		const docs =
			data?.flatMap((page) =>
				Array.isArray(page) ? page : page?.docs || []
			) ?? [];

		return {
			docs,
			page,
			size: size ?? 1,
			total,
			pages,
			aggregation
		};
	}, [data]); // Recalculate only when the 'data' array from SWR changes

	return {
		error,
		paginatedData,
		collectionDataPages: data || [],
		isInitialLoading: isLoading && size === 1,
		isLoadingPaginatedData: isValidating,
		size,
		loadMoreData,
		mutateCache
	};
};
