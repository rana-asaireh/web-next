import {useLocale} from 'next-intl';

/**
 * A hook that prepends the current locale to a given route string.
 * This is a temporary solution for handling localized routes while Nginx is in place.
 * @param {string} route - The route to which the locale will be prepended.
 * @returns {string} The full localized route path.
 */
export const useRouteWithLocale = ({route}: {route: string}): string => {
	// TODO: Remove this hook after Nginx is removed and The locale-based routing will be handled by Next.js middleware.
	const locale = useLocale();

	return `/${locale}/${route}`;
};
