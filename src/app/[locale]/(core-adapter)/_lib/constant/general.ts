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

export const ROUTES_WITH_SUB_MENU = [
	'/settings',
	'/jobseeker/courses',
	'/jobs',
	'/system-admin/filter-customization',
	'/system-admin/job-customization',
	'/system-admin/cv-customization',
	'/system-admin/form-builder',
	'/system-admin/website-settings'
];
