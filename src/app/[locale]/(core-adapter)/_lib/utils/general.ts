import {DIRECTIONS, LANGUAGES} from '../constant/general';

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

export const isClient = typeof window !== 'undefined';
