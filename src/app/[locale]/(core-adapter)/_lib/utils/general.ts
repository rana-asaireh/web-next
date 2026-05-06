import {DIRECTIONS, LANGUAGES} from '../constant/general';
import {locales} from '@/i18n/i18n-config';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';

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
	target,
	withLocale = true
}: {
	url: URL;
	locale: string;
	target: string;
	withLocale?: boolean;
}): Response => {
	if (withLocale) {
		url.pathname = `/${locale}/${target}`;
	} else {
		url.pathname = `${target}`;
	}

	return Response.redirect(url);
};
// Remove the locale from the pathname
export const excludeLocaleFromPath = ({pathname}: {pathname: string}): string => {
	const localePattern = new RegExp(`^/(${locales.join('|')})`);

	return pathname.replace(localePattern, '');
};

export const isPageInList = ({pathname, pagesList}: {pathname: string; pagesList: string[]}): boolean =>
	pagesList.some((page) => pathname === page || pathname.startsWith(`${page}/`));

export const getFullYear = (): number => {
	return new Date().getFullYear();
};

// Determine direction based on locale (e.g., "rtl" for Arabic, "ltr" for English)
export const getDirection = ({locale}: {locale: string}): string => {
	const language = Object.values(LANGUAGES).find((lang) => lang.abbreviation === locale);

	return language ? language.direction : DIRECTIONS.LTR;
};

export const getStreamableFileUrlByNextServer = ({id}: {id?: string}): string => {
	return `${apiBaseUrl}${FILE_API_CONFIG.getFileUrl?.replace('{id}', id || '')}`;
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

export const isClient = typeof window !== 'undefined';

/**
 * Decodes HTML entities in a string.
 */
export const decodeHtmlEntities = ({str}: {str: string}): string => {
	if (typeof window === 'undefined') return str; // Fallback for SSR
	const parser = new DOMParser();
	const doc = parser.parseFromString(`<!doctype html><body>${str}`, 'text/html');

	return doc.body.textContent || '';
};

// Detects Private Use Area currency symbols (e.g. SAR at U+E900).
// isSarSymbol({ value: '' }) → true  |  isSarSymbol({ value: 'USD' }) → false
export const isSarSymbol = ({value}: {value: string}): boolean => {
	const code = value.charCodeAt(0);

	return value.length === 1 && code >= 0xe000 && code <= 0xf8ff;
};

export const cloneSearchParams = ({searchParams}: {searchParams?: URLSearchParams | null}): URLSearchParams => {
	return new URLSearchParams(Array.from(searchParams?.entries() || []));
};
