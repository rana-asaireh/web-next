export const DIRECTIONS = {
	LTR: 'ltr',
	RTL: 'rtl'
};

export const LANGUAGES = {
	en: {abbreviation: 'en', name: 'english', direction: DIRECTIONS.LTR},
	ar: {abbreviation: 'ar', name: 'arabic', direction: DIRECTIONS.RTL}
};

export const FETCH_API_INTERCEPTOR_PREFIX = '/be-api';

export const IMAGE_MIME_TYPES = [
	'image/apng',
	'image/png',
	'image/avif',
	'image/jpg',
	'image/jpeg',
	'image/gif',
	'image/jfif',
	'image/pjpeg',
	'image/pjp',
	'image/bmp',
	'image/cur',
	'image/tif',
	'image/tiff'
];
export const GET_FILE_BLOB = ({file_key}: {file_key: string}): string => `/files?fileKey=${file_key}`;
