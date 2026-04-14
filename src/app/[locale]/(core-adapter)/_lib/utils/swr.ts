'use client';

import useSWR, {mutate} from 'swr';
import useSWRInfinite from 'swr/infinite';

/**
 * Revalidates routes based on specified keys.
 *
 * Used to re-fetch data when updating/submitting data
 * for example: updating job will lead to update the job information and job list before redirecting to job list page.
 *
 * @param {Object} params - The parameters for the function.
 * @param {string[]} params.keysToRevalidate - An array of route keys
 *        to revalidate. Only routes matching these keys will be affected.
 *
 * @returns {Promise<undefined[]>} A promise that resolves to an array
 *          of undefined values when the revalidation is complete.
 *
 *
 */
export const revalidateByExactMatchApiKeys = ({
	keysToRevalidate,
	revalidate = false
}: {
	keysToRevalidate: string[];
	revalidate?: boolean;
}): Promise<undefined[]> => {
	return mutate(
		(key) => typeof key === 'string' && keysToRevalidate.includes(key),
		undefined,
		{revalidate} // if false will delete the api key if true it will re-trigger the api key
	);
};

/**
 * Revalidates routes based on Base Api keys.
 * @param {Object} params - The parameters for the function.
 * @param {string[]} params.keysToRevalidate - An array of route keys
 *        to revalidate. Only routes matching these keys will be affected.
 * @param {boolean} [params.revalidate=false] - Whether to revalidate the data after mutation.
 * 	  If set to true, it triggers an immediate re-fetch of the matched keys. the data will be re-fetched with reset loading state;
 * 	  If false, will not send revalidate data will send empty ([]) and the cache will be cleared and revalidate the API.
 * @param {boolean} [params.forceOptions=false] - Whether to force the options to be passed to the mutate function.
 * 	  If true, will pass the options to the mutate function.
 * 	  If undefined, will pass the options to the mutate function if revalidate is true.
 */
export const revalidateByBaseApiKeys = async ({
	keysToRevalidate,
	revalidate = false,
	forceOptions = false
}: {
	keysToRevalidate: string[];
	revalidate?: boolean;
	forceOptions?: boolean;
}): Promise<(unknown | undefined)[]> => {
	const matcher = (key: unknown) => {
		return typeof key === 'string' && keysToRevalidate.some((keyToRevalidate) => key.includes(keyToRevalidate));
	};

	if (forceOptions) {
		return await mutate(matcher, undefined, {revalidate});
	}

	return await mutate(matcher, ...(revalidate ? [undefined, {revalidate: true}] : []));
};

/**
 * Clears the SWR cache.
 *
 * This function removes all cached data by invoking the `mutate` function
 * with a key selector that matches all keys (using a function that
 * always returns `true`). The cache is cleared without triggering any
 * revalidation, as specified by the `revalidate: false` option.
 *
 * @returns {Promise<void>} A promise that resolves when the cache
 *          has been cleared.
 *
 */
export const clearGlobalSwrCache = async (): Promise<void> => {
	await mutate(() => true, undefined, {revalidate: false});
};

/*
 * SWRConfig object to be used in the app.
 * It contains the useSWR and useSWRInfinite hooks.
 *
 * This is useful for providing a consistent SWR configuration
 * across the application.
 */
export const SWRConfig = {
	useSWR,
	useSWRInfinite
};
