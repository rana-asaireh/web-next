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

export const revalidateByBaseApiKeys = async ({
	keysToRevalidate,
	revalidate = false,
	matchedKeysToRevalidate = []
}: {
	keysToRevalidate: string[];
	revalidate?: boolean;
	matchedKeysToRevalidate?: string[];
}): Promise<undefined[]> => {
	if (matchedKeysToRevalidate.length) {
		await Promise.all(matchedKeysToRevalidate.map((key) => mutate(key)));
	}

	return mutate(
		(key) => {
			return (
				typeof key === 'string' &&
				keysToRevalidate.some((keyToRevalidate) =>
					key.includes(keyToRevalidate)
				)
			);
		},
		undefined,
		{revalidate}
	);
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
