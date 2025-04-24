export const DIRECTIONS = {
	LTR: 'ltr',
	RTL: 'rtl'
};

export const LANGUAGES = {
	en: {abbreviation: 'en', name: 'english', direction: DIRECTIONS.LTR},
	ar: {abbreviation: 'ar', name: 'arabic', direction: DIRECTIONS.RTL}
};

export const TIME_PERIOD = {AM: 'AM', PM: 'PM'};

export const GENDER = {
	MALE: 'Male',
	FEMALE: 'Female'
};

export const MIME_TYPES_MAP: Record<string, string> = {
	'application/pdf': 'pdf',
	'image/jpeg': 'jpg',
	'image/png': 'png',
	'text/plain': 'txt',
	'application/json': 'json'
};

export const SORTING_OPTIONS = {
	DESC: 'desc',
	ASC: 'asc'
};

export const DEBOUNCE_TIME_VALUE = 400;
export const DEFAULT_LIST_LIMIT = 10;

export const NUMBER_OF_LIST_ITEMS_OPTIONS = [
	{id: '10', label: '10', value: '10'},
	{id: '25', label: '25', value: '25'},
	{id: '50', label: '50', value: '50'}
];

export const GOOGLE_MAP_ADDRESS_API = ({address}: {address: string}): string =>
	`https://www.google.com/maps/search/?api=1&query=${address as string}`;

export const DEFAULT_LOGO = `<img style="width: 150px; height: 50px" src='/images/logos/jobbit-logo.webp' alt='logo' />`;

export const GOOGLE_EMBED_URL = 'https://www.google.com/maps/embed/v1';

export enum LineClampBasedOnScreenSize {
	NO_LINES_TRIM = 0,
	TRIM_LINES_TO_ONE = 1
}

export const RECAPTCHA_API = ({siteKey}: {siteKey: string}): string =>
	`https://www.google.com/recaptcha/enterprise.js?render=${siteKey}`;

export const IOS_APP_LINK = 'https://apps.apple.com/app/id6740414091';
export const GOOGLE_APP_LINK =
	'https://play.google.com/store/apps/details?id=com.jobbit.app';

export const DEFAULT_COUNTRY_PHONE_INTRO = '+966';

export enum USER_TYPE {
	EMPLOYER = 'Employer',
	EMPLOYEE = 'Employee',
	ADMIN = 'Admin'
}

export enum DELETE_MODAL_TYPES {
	DELETE = 'delete',
	RESTORE = 'restore'
}

export enum CURSOR_TYPES {
	POINTER = 'pointer',
	NOT_ALLOWED = 'not-allowed'
}

export enum MIME_TYPE {
	ZIP = 'application/zip',
	IMAGE = 'image',
	PDF = 'application/pdf',
	VIDEO = 'video',
	XLSX = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
	XLS = 'application/vnd.ms-excel',
	XLSM = 'application/vnd.ms-excel.sheet.macroEnabled.12',
	WORD = 'application/msword',
	XML = 'image/svg+xml',
	CSV = 'text/csv',
	DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
}
