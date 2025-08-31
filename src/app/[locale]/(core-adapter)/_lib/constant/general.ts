export const DIRECTIONS = {
	LTR: 'ltr',
	RTL: 'rtl'
};

export const LANGUAGES = {
	en: {abbreviation: 'en', name: 'english', direction: DIRECTIONS.LTR},
	ar: {abbreviation: 'ar', name: 'arabic', direction: DIRECTIONS.RTL}
};

export const FETCH_API_INTERCEPTOR_PREFIX = '/be-api';

export const JOBBIT_LOGO_ALT = 'Jobbit Logo';

export const FILE_API_CONFIG = {
	uploadUrl: '/files',
	fileIdKey: 'file_key',
	fetchUrl: '/files?fileKey={id}'
};
