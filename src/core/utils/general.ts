import {
	DIRECTIONS,
	GENDER,
	LANGUAGES,
	NUMBER_OF_LIST_ITEMS_OPTIONS
} from '@/core/constants/general';
import {ICurrency, IBaseCurrency} from '@jobs/_lib/models/applicant.interface';
import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import {FieldValues} from 'react-hook-form';
import dayjs from 'dayjs';
import {
	ITranslateFunction,
	LanguagesAbbreviations
} from '@core/models/translation.interface';
import bgFemale from '@public/images/bg/female.webp';
import bgMale from '@public/images/bg/male.webp';
import {
	ITranslatedEntity,
	TranslationDetails
} from '@core/ui/components/models/translation.interface';

// Determine direction based on locale (e.g., "rtl" for Arabic, "ltr" for English)
export const getDirection = ({locale}: {locale: string}): string => {
	const language = Object.values(LANGUAGES).find(
		(lang) => lang.abbreviation === locale
	);

	return language ? language.direction : DIRECTIONS.LTR;
};

/**
 * Redirects the user to a specified target page within a given locale.
 * @param url - The URL object representing the current request URL.
 * @param locale - The locale to which the user should be redirected.
 * @param target - The target page path within the locale.
 * @returns A Response object that performs the redirection.
 */
export const redirectToPage = ({
	url,
	locale,
	target
}: {
	url: URL;
	locale: string;
	target: string;
}): Response => {
	url.pathname = `/${locale}/${target}`;

	return Response.redirect(url);
};

/**
 * Appends the language parameter to the URL.
 *
 * @param {string} url - The base URL.
 * @param {string} lang - The language parameter to append.
 * @return {string} The URL with the language parameter appended.
 */

export function handleQueryString({
	url,
	lang
}: {
	url: string;
	lang?: string;
}): string {
	if (!lang) return url;

	return `${url}${url.includes('?') ? '&' : '?'}lang=${lang}`;
}

// Remove the locale from the pathname
export const excludeLocaleFromPath = ({
	locales,
	pathname
}: {
	locales: readonly string[];
	pathname: string;
}): string => {
	const localePattern = new RegExp(`^/(${locales.join('|')})`);

	return pathname.replace(localePattern, '');
};

/**
 * Converts a `Record<string, string | string[]>` of search parameters into a query string.
 *
 * This utility function takes an object representing search parameters and converts it into a URL query string.
 * If a parameter value is an array, each value is appended separately to the query string under the same key.
 * The resulting query string will include a leading '?' if any parameters are present.
 *
 * @function
 * @param {Object} params - The parameters object.
 * @param {Record<string, string | string[]>} params.searchParams - An object where each key corresponds to a query parameter name,
 * and the value is either a string or an array of strings representing the parameter values.
 *
 * @returns {string} The formatted query string. If the `searchParams` object is empty, an empty string is returned.
 *
 * @example
 * // Example usage:
 * const searchParams = {
 *   category: ['books', 'electronics'],
 *   sort: 'price_asc',
 * };
 * const queryString = convertSearchParamsToQueryString({ searchParams });
 * // Output: "?category=books&category=electronics&sort=price_asc"
 */
export const convertSearchParamsToQueryString = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): string => {
	const params = new URLSearchParams();

	// Iterate over each key-value pair in searchParams.
	Object.entries(searchParams).forEach(([key, value]) => {
		// If the value is an array, append each element separately under the same key.
		if (Array.isArray(value)) {
			value.forEach((val) => params.append(key, val));
		} else {
			// Otherwise, append the single value directly.
			params.append(key, value);
		}
	});

	// Convert the URLSearchParams object to a string.
	const queryString = params.toString();

	// Return the query string with a leading '?' if it is not empty.
	return queryString ? `?${queryString}` : '';
};

/**
 *
 * @param {Record<string, string>} searchParams - The original search parameters object.
 * @returns {Record<string, string>} A new searchParams object with the validated "limit" value.
 *
 * @example
 * const params = { page: "2", limit: "100" };
 * const searchParams = updateSearchParamsWithValidLimit({searchParams});
 * // Output: { page: "2", limit: "50" }
 */
export const updateSearchParamsWithValidLimit = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): Record<string, string | string[]> => {
	const updatedParams = {...searchParams};
	// Check if "limit" exists in searchParams and apply validation
	const {limit} = updatedParams as Record<string, string>;
	if (limit as string) {
		updatedParams.limit = getValidLimitParams({limit});
	}

	return updatedParams;
};

/**
 * Validates and adjusts the "limit" parameter value.
 * If num > 50, set to '50', if it's a valid limit, keep it, otherwise set to '10'
 *
 * Ensures that the provided limit is within a predefined set of valid values.
 * @param {string} limit - The limit value to validate.
 *
 * @returns {string} The adjusted valid limit value.
 *
 * @example
 * getValidLimitParams({ limit: "100" }); // Returns "50"
 * getValidLimitParams({ limit: "25" });  // Returns "25"
 * getValidLimitParams({ limit: "5" });   // Returns "10"
 */
export const getValidLimitParams = ({limit}: {limit: string}): string => {
	const num = Number(limit);
	const validLimits = NUMBER_OF_LIST_ITEMS_OPTIONS.map((option) =>
		Number(option.value)
	);
	const finalLimit =
		num > 50 ? '50' : validLimits.includes(num) ? limit : '10';

	return finalLimit;
};
/**
 * Checks if the provided value is considered nullable.
 *
 * A value is considered nullable if it is:
 * - An empty string (`''`)
 * - `null`
 * - `undefined`
 *
 * @param {Object} param - An object containing the value to check.
 * @param {unknown} param.value - The value to evaluate for nullability.
 * @returns {boolean} - Returns `true` if the value is nullable, otherwise `false`.
 *
 *
 * **/
export function isNullable({value}: {value: unknown}): boolean {
	return value === '' || value === null || value === undefined;
}

/**
 * Updates the URL's query string based on the provided data object and pathname.
 *
 * This function creates a query string from the `data` object, omitting the `search` property if it is
 * an empty string or undefined. It then updates the browser's URL to include this query string.
 *
 * @param {Object} params - The parameters object.
 * @param {FieldValues} params.data - The data object used to generate the query string. It can contain various key-value pairs,
 *                                     with the `search` property being conditionally excluded if it is empty or undefined.
 * @param {string} params.pathname - The base path of the URL to be updated. This should be the path part of the URL
 *                                    excluding the query string.
 * @param {AppRouterInstance} params.router - The router instance used to update the URL. This object should provide
 *                                            a `push` method to navigate to the new URL.
 */
export const updateQueryString = ({
	data,
	pathname,
	router,
	scroll = true
}: {
	data: FieldValues;
	pathname: string;
	router: AppRouterInstance;
	scroll?: boolean;
}): void => {
	// Create a copy of the data object to modify it
	const queryData = {...data};

	// Check if 'search' is an empty string or undefined, and if so, delete it from the queryData object
	if (!queryData.search) {
		delete queryData.search;
	}
	const query = new URLSearchParams(queryData).toString();
	router.push(`${pathname}?${query}`, {scroll});
};

export const getUserAge = ({birthDate}: {birthDate: string}): number => {
	const _birthDate = dayjs(birthDate);
	const nowDate = dayjs();

	return nowDate.diff(_birthDate, 'year');
};

// Helper to get User currency based on user data
export const getUserCurrency = ({
	locale,
	currency
}: {
	locale: LanguagesAbbreviations;
	currency: IBaseCurrency | ICurrency | ITranslatedEntity;
}): string => {
	return locale == LANGUAGES.ar.abbreviation
		? getDataTranslation({
			field: currency as ITranslatedEntity,
			defaultValue: currency?.name || '',
			locale
		})
		: (currency as IBaseCurrency)?.abbreviation || '';
};

// Helper to fetch translation or fallback to default
export const getDataTranslation = ({
	field,
	defaultValue,
	locale,
	translationName = 'Jobseeker'
}: {
	field: ITranslatedEntity;
	defaultValue: string;
	locale: string;
	translationName?: keyof TranslationDetails;
}): string => {
	return (
		field?.translations?.[locale.toUpperCase() as LanguagesAbbreviations]?.[
			translationName
		] ||
		defaultValue ||
		' - '
	);
};

// Helper to fetch translation
export const getNameTranslation = ({
	field,
	locale
}: {
	field?: ITranslatedEntity;
	locale: string;
}): string => {
	return (
		field?.translations?.[locale.toUpperCase() as LanguagesAbbreviations]
			?.name ||
		field?.name ||
		''
	);
};

export const getValidUserPicture = ({
	pictureUrl,
	gender
}: {
	gender?: string;
	pictureUrl?: string;
}): string => {
	return pictureUrl
		? pictureUrl
		: gender === GENDER.FEMALE
			? bgFemale.src
			: bgMale.src;
};

// normalize string[] to a single string
export const convertArrayToString = ({
	value,
	t
}: {
	value?: string | string[];
	t: ITranslateFunction;
}): string | undefined => {
	return Array.isArray(value) ? value.join(`${t('comma')} `) : value;
};

// check if url query is empty
export const isEmptyQuery = ({
	searchParams
}: {
	searchParams: URLSearchParams;
}): boolean => {
	const allowedParams = ['page', 'search'];
	const keys = Array.from(searchParams.keys());

	return keys.every((key) => allowedParams.includes(key)) && keys.length <= 2;
};

/**
 * Deeply merges two objects, with `newData` overriding values in `existingData`.
 * - If a key exists in both `existingData` and `newData`:
 *   - If the value is an object, it merges recursively.
 *   - Otherwise, the value from `newData` overrides the value in `existingData`.
 * - Arrays and primitive values are replaced directly from `newData`.
 *
 */
type IMergeObject = Record<
	string,
	| string[]
	| Record<string, unknown>
	| number[]
	| number
	| null
	| string
	| undefined
>;

export const deepMergeObjects = (
	existingData: IMergeObject,
	newData: IMergeObject
): IMergeObject => {
	const isObject = (value: unknown): value is Record<string, unknown> => {
		return typeof value === 'object' && value !== null;
	};
	for (const key in newData) {
		if (newData[key] === null) {
			existingData[key] = undefined;
		} else if (
			isObject(newData[key]) &&
			!Array.isArray(newData[key]) &&
			isObject(existingData[key]) &&
			!Array.isArray(existingData[key])
		) {
			existingData[key] = deepMergeObjects(
				existingData[key] as IMergeObject,
				newData[key] as IMergeObject
			);
		} else {
			existingData[key] = newData[key];
		}
	}

	return existingData;
};

/**
 * function to format numbers with local string function
 * @param {number | string} number - The number to format
 * @returns {string} - result with format
 *
 * Example usage:
 *
 * formatNumber({ value: 1000 }); // Expected: "1,000" (depending on locale)
 * formatNumber({ value: "1234567" }); // Expected: "1,234,567" (depending on locale)
 */
export const formatNumber = ({value}: {value?: number | string}): string => {
	if (isNullable({value})) {
		return '0';
	}

	return Number(value).toLocaleString();
};

export const isMobileDevice = (): {isMobile: boolean} => {
	const isMobile = /mobile/i.test(navigator.userAgent);

	return {isMobile};
};
export const isIOSDevice = (): boolean => {
	return /iPad|iPhone|iPod/.test(navigator.userAgent);
};

export const isTextArabic = ({text}: {text: string}): boolean =>
	/[\u0600-\u06FF]/.test(text);

export const isClient = typeof window !== 'undefined';

/**
 * Extracts all values from the given object and returns them as a flattened array of strings.
 *
 * @param {Object} params - An object containing `data` property.
 * @param {Record<string, string[]>} params.data - The input object with keys as strings and values as arrays of strings.
 * @returns {string[]} - A flattened array containing all string values from the input object.
 *
 * @example
 * const inputData = {
 *   dashboard: ["67962cd2ec4e9234b4e45e3d", "67962cd2ec4e9234b4e45e3e"],
 *   settings: ["67962cd2ec4e9234b4e45e44", "67962cd2ec4e9234b4e45e48"],
 *   jobs: ["67962cd2ec4e9234b4e45e54"]
 * };
 *
 * const result = extractAllKeys({ data: inputData });
 * console.log(result);
 * // Output: ["67962cd2ec4e9234b4e45e3d", "67962cd2ec4e9234b4e45e3e", "67962cd2ec4e9234b4e45e44", "67962cd2ec4e9234b4e45e48", "67962cd2ec4e9234b4e45e54"]
 */
export const extractAllKeys = ({
	data
}: {
	data: Record<string, string[]>;
}): string[] => {
	return Object.values(data).flat();
};

export const isPageInList = ({
	pathname,
	pagesList
}: {
	pathname: string;
	pagesList: string[];
}): boolean => pagesList.some((page) => page.includes(pathname));

/**
 * Wraps a given text with bidirectional markers to enforce proper text direction.
 *
 * - Uses `\u202B` (RLE - Right-to-Left Embedding) if the text is primarily Arabic.
 * - Uses `\u202A` (LRE - Left-to-Right Embedding) if the text is primarily English or LTR.
 * - Ends with `\u202C` (PDF - Pop Directional Formatting) to reset text direction.
 *
 * @param {Object} params - Function parameter object.
 * @param {string} value - The text to be wrapped.
 * @returns {string} The text wrapped with appropriate bidirectional markers.
 */
export const getWrappedBidiText = ({value}: {value: string}): string => {
	const directionMarker = isTextArabic({text: value}) ? '\u202B' : '\u202A';

	return `${directionMarker}${value}\u202C`;
};

export const getUserFullAddress = ({
	country,
	city,
	t
}: {
	country?: string;
	city?: string;
	t: ITranslateFunction;
}): string => {
	return country || city ? `${country}${t('comma')} ${city}`.trim() : '-';
};
