import {usePathname, useSearchParams} from 'next/navigation';
import {useEffect} from 'react';
import {
	getRouteIndexFromQueryParamsGlobalState,
	queryParamsGlobalState
} from '@core/utils/query-params-global-state';

/**
 * Custom hook to synchronize query parameters with a global state.
 *
 * This hook tracks the query parameters for the current page's pathname
 * and updates the `queryParamsGlobalState` accordingly. It ensures that
 * each pathname in the global state maintains its latest query parameters.
 *
 * Functionality:
 * - Extracts the current pathname and query parameters using Next.js navigation hooks.
 * - Checks if the pathname already exists in `queryParamsGlobalState`.
 * - If the pathname exists, updates the stored query parameters.
 * - If the pathname does not exist, adds a new entry to the global state.
 *
 * Dependencies:
 * - `usePathname` from `next/navigation` for retrieving the current page's pathname.
 * - `useSearchParams` from `next/navigation` for retrieving the current query parameters.
 * - `getRouteIndexFromQueryParamsGlobalState` to find the index of an existing entry.
 * - `queryParamsGlobalState` to maintain a global state of query parameters.
 *
 * @returns {void} This hook does not return anything; it only updates the global state.
 */

const useGlobalStateQueryParams = (): void => {
	const queryParams = useSearchParams().toString();
	const pathname = usePathname();

	useEffect(() => {
		const existingIndex = getRouteIndexFromQueryParamsGlobalState({
			pagePathname: pathname
		});
		const isPathnameAlreadyCached = existingIndex !== -1;

		if (isPathnameAlreadyCached) {
			// Update queryParams if pathname exists
			queryParamsGlobalState.current[existingIndex].queryParams =
				queryParams;
		} else {
			// Add new entry if pathname does not exist
			queryParamsGlobalState.current.push({
				pathname,
				queryParams
			});
		}
	}, [queryParams]);
};

export default useGlobalStateQueryParams;
