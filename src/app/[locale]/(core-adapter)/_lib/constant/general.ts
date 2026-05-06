export const DIRECTIONS = {
	LTR: 'ltr',
	RTL: 'rtl'
};

export const LANGUAGES = {
	en: {abbreviation: 'en', name: 'english', direction: DIRECTIONS.LTR},
	ar: {abbreviation: 'ar', name: 'arabic', direction: DIRECTIONS.RTL}
};

export const FETCH_API_INTERCEPTOR_PREFIX = '/be-api';

export const ROUTES_WITH_SUB_MENU = [
	'/settings',
	'/jobseeker/courses',
	'/jobs',
	'/system-admin/filter-customization',
	'/system-admin/job-customization',
	'/system-admin/cv-customization',
	'/system-admin/form-builder'
];

export const STANDARD_DATE_FORMAT = 'YYYY-MM-DD';
