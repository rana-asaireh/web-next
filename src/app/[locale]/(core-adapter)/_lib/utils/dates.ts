import {DEFAULT_LOCALE, LOCALE_MAP} from '../constant/general';

/**
 * Formats a date string into a localized readable format (e.g., "24 September, 2025").
 * Supports English and Arabic locales.
 *
 * @param {string} dateString - The ISO date string (e.g., "2025-09-24T11:16:54.555Z").
 * @param {"en" | "ar"} [locale="en"] - The locale for formatting ("en" for English, "ar" for Arabic).
 * @returns {string} - The formatted date string with a comma before the year.
 *
 * @example
 * formatDate("2025-09-24T11:16:54.555Z", "en");
 * // "24 September, 2025"
 *
 * @example
 * formatDate("2025-09-24T11:16:54.555Z", "ar");
 * // "24 سبتمبر، 2025"
 */
export const formatDate = ({
	dateString,
	locale
}: {
	dateString: string;
	locale: string;
}): string => {
	const date = new Date(dateString);

	// Get the proper locale from the map
	const browserLocale = LOCALE_MAP?.[locale] || DEFAULT_LOCALE;

	// Format normally
	const formatted = new Intl.DateTimeFormat(browserLocale, {
		day: 'numeric',
		month: 'long',
		year: 'numeric'
	}).format(date);

	const comma = locale === 'ar' ? '،' : ',';

	// Insert comma before last part (year)
	return formatted.replace(/ (\d{4})$/, `${comma} $1`);
};
