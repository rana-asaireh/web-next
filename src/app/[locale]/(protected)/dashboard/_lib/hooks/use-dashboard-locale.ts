import {useLocale} from 'next-intl';

/**
 * Custom hook to get the current locale in uppercase format.
 * Used for consistency across the dashboard module when interacting with API data keys.
 */
export const useDashboardLocale = (): string => {
	const locale = useLocale();

	return locale.toUpperCase();
};
