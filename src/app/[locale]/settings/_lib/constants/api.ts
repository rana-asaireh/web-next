export const SETTINGS_API_LINKS = {
	SETTINGS: '/settings',

	SETTINGS_CHANGE_PASSWORD: '',
	NOTIFICATION_SETTINGS: '',
	ASSESSMENT_INVITATION: ''
};

export const JOB_TEMPLATES_LINKS = {
	JOB_TEMPLATES_LIST: '',
	CREATE_JOB_TEMPLATE: '',
	DELETE_JOB_TEMPLATE: (jobTemplateId: string): string => `${jobTemplateId}`,
	GET_JOB_TEMPLATE_DATA: (jobTemplateId: string): string =>
		`${jobTemplateId}`,
	UPDATE_JOB_TEMPLATE: (jobTemplateId: string): string => `${jobTemplateId}`
};

export const LOCATIONS_LINKS = {
	LOCATIONS_LIST: '',
	CREATE_LOCATION: '',
	DELETE_LOCATION: (jobTemplateId: string): string => `${jobTemplateId}`,
	GET_LOCATION_DATA: (jobTemplateId: string): string => `${jobTemplateId}`,
	UPDATE_LOCATION: (jobTemplateId: string): string => `${jobTemplateId}`
};

export const SETTINGS_EMPLOYERS = {
	EMPLOYER_TEAM_MEMBER: '',
	ALL_PARTNERS_LIST: '',
	TOP_PARTNERS_LIST: '',
	EMPLOYER_COMPANY_NAMES: ''
};

export const OFFERS_SETTINGS_API_LINKS = {
	GET_OFFER_LETTERS: '',
	CREATE_OFFER_LETTER: '',
	GET_OFFER_LETTER: '',
	EDIT_OFFER_LETTER: '',
	DELETE_OFFER_LETTER: '',
	GET_OFFER_LETTERS_VARIABLES: ''
};

export const DICTIONARY_LINKS = {
	GET_DICTIONARY_CATEGORIES: '',
	GET_DICTIONARY_TRANSLATIONS: '',
	CREATE_DICTIONARY_TRANSLATIONS: '',
	EDIT_DICTIONARY_TRANSLATIONS: (dictionaryId: string): string =>
		`${dictionaryId}`,
	DELETE_DICTIONARY_TRANSLATIONS: (dictionaryId: string): string =>
		`${dictionaryId}`,
	GET_TRANSLATION_BY_LANG: '',
	SYNC_TRANSLATION: ''
};

const SHARED_LOOKUP_PATH = '/settings/lookups';

export const LOOKUP_LINKS = {
	COUNTRIES: ({lookupType}: {lookupType?: string}): string =>
		`${SHARED_LOOKUP_PATH}/countries${lookupType ? `?type=${lookupType}` : ''}`,
	CITIES: ({lookupType}: {lookupType?: string}): string =>
		`${SHARED_LOOKUP_PATH}/cities${lookupType ? `?type=${lookupType}` : ''}`,
	SECTORS: ({lookupType}: {lookupType?: string}): string =>
		`${SHARED_LOOKUP_PATH}/sectors${lookupType ? `?type=${lookupType}` : ''}`,
	COMPANY_CLASSIFICATIONS: ({lookupType}: {lookupType?: string}): string =>
		`${SHARED_LOOKUP_PATH}/company-classifications${lookupType ? `?type=${lookupType}` : ''}`,
	COMPANY_TYPES: ({lookupType}: {lookupType?: string}): string =>
		`${SHARED_LOOKUP_PATH}/company-types${lookupType ? `?type=${lookupType}` : ''}`,
	COMPANY_SIZES: ({lookupType}: {lookupType?: string}): string =>
		`${SHARED_LOOKUP_PATH}/company-sizes${lookupType ? `?type=${lookupType}` : ''}`,
	FUNCTIONAL_AREAS: ({lookupType}: {lookupType?: string}): string =>
		`${SHARED_LOOKUP_PATH}/functional-areas${lookupType ? `?type=${lookupType}` : ''}`,
	EDUCATIONAL_LEVELS: ({lookupType}: {lookupType?: string}): string =>
		`${SHARED_LOOKUP_PATH}/educational-levels${lookupType ? `?type=${lookupType}` : ''}`,
	EXPERIENCE_LEVELS: ({lookupType}: {lookupType?: string}): string =>
		`${SHARED_LOOKUP_PATH}/experience-levels${lookupType ? `?type=${lookupType}` : ''}`,
	SKILLS: ({lookupType}: {lookupType?: string}): string =>
		`${SHARED_LOOKUP_PATH}/skills${lookupType ? `?type=${lookupType}` : ''}`,
	CERTIFICATES: ({lookupType}: {lookupType?: string}): string =>
		`${SHARED_LOOKUP_PATH}/certifications${lookupType ? `?type=${lookupType}` : ''}`,
	GENDERS: ({lookupType}: {lookupType?: string}): string =>
		`${SHARED_LOOKUP_PATH}/genders${lookupType ? `?type=${lookupType}` : ''}`,
	MARITAL_STATUS: ({lookupType}: {lookupType?: string}): string =>
		`${SHARED_LOOKUP_PATH}/marital-statuses${lookupType ? `?type=${lookupType}` : ''}`,
	VISA_STATUS: ({lookupType}: {lookupType?: string}): string =>
		`${SHARED_LOOKUP_PATH}/visa-statuses${lookupType ? `?type=${lookupType}` : ''}`,
	LANGUAGES: ({lookupType}: {lookupType?: string}): string =>
		`${SHARED_LOOKUP_PATH}/languages${lookupType ? `?type=${lookupType}` : ''}`,
	VISA_STATUSES: ({lookupType}: {lookupType?: string}): string =>
		`${SHARED_LOOKUP_PATH}/visa-statuses${lookupType ? `?type=${lookupType}` : ''}`,
	AGE_GROUP: ({lookupType}: {lookupType?: string}): string =>
		`${SHARED_LOOKUP_PATH}/age-groups${lookupType ? `?type=${lookupType}` : ''}`,
	LOCATIONS: ({lookupType}: {lookupType?: string}): string =>
		`${SHARED_LOOKUP_PATH}/locations${lookupType ? `?type=${lookupType}` : ''}`,
	BENEFITS: ({lookupType}: {lookupType?: string}): string =>
		`${SHARED_LOOKUP_PATH}/benefits${lookupType ? `?type=${lookupType}` : ''}`,
	JOB_TYPES: ({lookupType}: {lookupType?: string}): string =>
		`${SHARED_LOOKUP_PATH}/job-types${lookupType ? `?type=${lookupType}` : ''}`,
	CURRENCIES: ({lookupType}: {lookupType?: string}): string =>
		`${SHARED_LOOKUP_PATH}/currencies${lookupType ? `?type=${lookupType}` : ''}`,
	TIME_ZONE: ({lookupType}: {lookupType?: string}): string =>
		`${SHARED_LOOKUP_PATH}/time-zone${lookupType ? `?type=${lookupType}` : ''}`
};
