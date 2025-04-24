import {ReadonlyURLSearchParams} from 'next/navigation';
import {FieldValues} from 'react-hook-form';

export const appendAdditionalParamsIntoUrlQuery = ({
	additionalParams = '',
	searchParams
}: {
	additionalParams?: string;
	searchParams: ReadonlyURLSearchParams;
}): string => {
	const allParams = new URLSearchParams(searchParams);

	return (
		Array.from(allParams.entries())
			.map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
			.join('&') + additionalParams
	);
};

/**
 * Returns a query parameter string if the value is provided.
 *
 * @param key - The key for the query parameter.
 * @param value - The optional value for the query parameter.
 * @param includeAmpersandPrefix - Whether to include an ampersand (&) before the query parameter.
 * @returns A query parameter string or an empty string if no value is provided.
 */
export const appendQueryParam = ({
	key,
	value,
	includeAmpersandPrefix = true
}: {
	key: string;
	value?: string;
	includeAmpersandPrefix?: boolean;
}): string =>
	value
		? `${includeAmpersandPrefix ? '&' : ''}${key}=${encodeURIComponent(value)}`
		: '';

/**
 * Excludes specified keys from the URLSearchParams object.
 *
 * @param searchParams - A ReadonlyURLSearchParams instance representing the current query parameters.
 * @param excludedKeys - An array of keys to be excluded from the search parameters.
 * @returns An object containing the query parameters, excluding the specified keys.
 */
export const excludeKeysFormSearchParams = ({
	searchParams,
	excludedKeys
}: {
	searchParams: ReadonlyURLSearchParams;
	excludedKeys: string[];
}): FieldValues =>
	Object.fromEntries(
		Array.from(searchParams.entries()).filter(
			([key]) => !excludedKeys.includes(key)
		)
	);
