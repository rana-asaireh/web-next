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

export const LOOKUP_LINKS = {
	COUNTRIES: 'countries',
	CITIES: 'cities',
	SECTORS: 'sectors',
	COMPANY_CLASSIFICATIONS: 'company-classifications',
	COMPANY_TYPES: 'company-types',
	COMPANY_SIZES: 'company-sizes',
	FUNCTIONAL_AREAS: 'functional-areas',
	EDUCATIONAL_LEVELS: 'educational-levels',
	EXPERIENCE_LEVELS: 'experience-levels',
	SKILLS: 'skills',
	CERTIFICATES: 'certifications',
	GENDERS: 'genders',
	MARITAL_STATUS: 'marital-statuses',
	VISA_STATUS: 'visa-statuses',
	LANGUAGES: 'languages',
	VISA_STATUSES: 'visa-statuses',
	AGE_GROUP: 'age-groups',
	LOCATIONS: 'locations',
	BENEFITS: 'benefits',
	JOB_TYPES: 'job-types',
	CURRENCIES: 'currencies',
	TIME_ZONE: 'time-zone'
};
