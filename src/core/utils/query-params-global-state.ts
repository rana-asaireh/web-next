import {excludeLocaleFromPath} from '@/core/utils/general';
import {locales} from '@/i18n/i18n-config';

/**
 * Global state object to store the query parameters for different routes.
 * This state maintains an array of objects, each containing a pathname
 * and its associated query parameters.
 */
export const queryParamsGlobalState = {
	current: [{pathname: '', queryParams: ''}]
};

/**
 * Retrieves the index of a given route in the `queryParamsGlobalState` array.
 *
 * @param {Object} params - The parameters object.
 * @param {string} params.pagePathname - The pathname of the page to search for.
 * @returns {number} - The index of the route in the global state array, or -1 if not found.
 */
export const getRouteIndexFromQueryParamsGlobalState = ({
	pagePathname
}: {
	pagePathname: string;
}): number => {
	return queryParamsGlobalState.current.findIndex(
		({pathname}) => pathname === pagePathname
	);
};

/**
 * Retrieves a stored route from the `queryParamsGlobalState` array based on the pathname.
 *
 * @param {string} pagePathname - The pathname of the page to retrieve.
 * @returns The matched route object if found, by findRouteByPathname.
 */
export const getRouteFromQueryParamsGlobalState = ({
	pagePathname
}: {
	pagePathname: string;
}): {pathname: string; queryParams: string} | undefined => {
	return findRouteByPathname({pagePathname});
};

/**
 * Retrieves a stored route from the `queryParamsGlobalState` array based on the pathname.
 * This function excludes locale prefixes from the pathname before performing the lookup.
 *
 * @param {string} pagePathname - The pathname of the page to retrieve.
 * @returns {{ pathname: string; queryParams: string } | undefined} - The matched route object if found, otherwise undefined.
 */
const findRouteByPathname = ({pagePathname}: {pagePathname: string}) =>
	queryParamsGlobalState.current.find(
		({pathname}) =>
			excludeLocaleFromPath({pathname, locales}) === pagePathname
	);
