import {DIRECTIONS, LANGUAGES} from '../constant/general';
import {ILogoTheme} from '@settings/_lib/models/website-settings.interface';

const apiBaseUrl = process.env.NEXT_PUBLIC_API_SERVER;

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

export const isPageInList = ({
	pathname,
	pagesList
}: {
	pathname: string;
	pagesList: string[];
}): boolean => pagesList.some((page) => page.includes(pathname));

export const getFullYear = (): number => {
	return new Date().getFullYear();
};

// Determine direction based on locale (e.g., "rtl" for Arabic, "ltr" for English)
export const getDirection = ({locale}: {locale: string}): string => {
	const language = Object.values(LANGUAGES).find(
		(lang) => lang.abbreviation === locale
	);

	return language ? language.direction : DIRECTIONS.LTR;
};

export const getStreamableFileUrl = ({
	id,
	isThumbnail
}: {
	id?: string;
	isThumbnail?: boolean;
}): string => {
	const queryParams = isThumbnail ? `?thumbnail=${isThumbnail}` : '';

	return `${apiBaseUrl}/settings/file/${id}/stream${queryParams}`;
};

/**
 * Constructs a full localized route using the current locale from the browser's URL path.
 *
 * @param route - The target internal route (e.g., "/dashboard" or "/settings").
 * @returns A new route string that includes the current locale (e.g., "/en/dashboard").
 *
 * @example
 * // If the current path is "/en/profile"
 * getRouteWithLocale({ route: "/settings" }); // returns "/en/settings"
 */
export const getRouteWithLocale = ({route}: {route: string}): string => {
	// Get the current pathname from the browser's address bar
	const path = window.location.pathname;

	// Split the path into segments, e.g., ['', 'en', 'dashboard']
	const segments = path.split('/'); // ['', 'en', 'dashboard']

	// Extract the locale from the first segment (after the initial '/')
	const locale = segments[1] || null;

	return `/${locale}${route}`;
};

// Get the logo URL for a specific locale
export const getLogoUrl = ({
	logo,
	locale
}: {
	logo?: ILogoTheme;
	locale: string;
}): string | null => {
	const logoId = logo?.translations?.[locale.toUpperCase()] || logo?.logo;

	return typeof logoId === 'string' && logoId?.trim()?.length > 0
		? getStreamableFileUrl({id: logoId})
		: null;
};

/**
 * Generic normalizer for params
 * Example: replaces `-` with `_`
 */
export const normalizeString = ({
	text,
	replacer = ['-', '_']
}: {
	text?: string;
	replacer?: [string, string];
}): string => {
	if (!text) return '';
	const [searchValue, replaceValue] = replacer;

	return text.replaceAll(searchValue, replaceValue);
};

/**
 * Capitalizes the first letter of a given string.
 *
 * @param param0 - An object containing the string to capitalize.
 * @param param0.str - The string whose first letter will be capitalized.
 * @returns The input string with its first letter capitalized. If the input is empty or falsy, returns it as is.
 */
export const capitalizeFirstLetter = ({str}: {str: string}): string => {
	if (!str) return str;

	return str.charAt(0).toUpperCase() + str.slice(1);
};
