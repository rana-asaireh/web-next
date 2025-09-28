export const DIRECTIONS = {
	LTR: 'ltr',
	RTL: 'rtl'
};

export const LANGUAGES = {
	en: {abbreviation: 'en', name: 'english', direction: DIRECTIONS.LTR},
	ar: {abbreviation: 'ar', name: 'arabic', direction: DIRECTIONS.RTL}
};

export const FETCH_API_INTERCEPTOR_PREFIX = '/be-api';

/**
 * Mapping of application locale codes to standard Intl locale identifiers
 */
export const LOCALE_MAP: {[key: string]: string} = {
	en: 'en-GB',
	ar: 'ar-AE'
};

/**
 * Default locale to use when the provided locale is not found in the map
 */
export const DEFAULT_LOCALE = 'en-GB';
