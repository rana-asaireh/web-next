import {LookupsType} from '../models/lookups.type';

export const SETTINGS_API_LINKS = {
	SETTINGS: '/settings',
	DICTIONARY_LANGUAGES: '/dictionary-languages/filter',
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
	COUNTRIES: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${SHARED_LOOKUP_PATH}/countries?type=${lookupType}`,
	CITIES: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${SHARED_LOOKUP_PATH}/cities?type=${lookupType}}`,
	SECTORS: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${SHARED_LOOKUP_PATH}/sectors?type=${lookupType}}`,
	COMPANY_CLASSIFICATIONS: ({
		lookupType
	}: {
		lookupType?: LookupsType;
	}): string =>
		`${SHARED_LOOKUP_PATH}/company-classifications?type=${lookupType}}`,
	COMPANY_TYPES: ({
		lookupType = 'job_post'
	}: {
		lookupType: LookupsType;
	}): string => `${SHARED_LOOKUP_PATH}/company-types?type=${lookupType}}`,
	COMPANY_SIZES: ({
		lookupType = 'job_post'
	}: {
		lookupType: LookupsType;
	}): string => `${SHARED_LOOKUP_PATH}/company-sizes?type=${lookupType}}`,
	FUNCTIONAL_AREAS: ({
		lookupType = 'job_post'
	}: {
		lookupType: LookupsType;
	}): string => `${SHARED_LOOKUP_PATH}/functional-areas?type=${lookupType}}`,
	EDUCATIONAL_LEVELS: ({
		lookupType = 'job_post'
	}: {
		lookupType: LookupsType;
	}): string =>
		`${SHARED_LOOKUP_PATH}/educational-levels?type=${lookupType}}`,
	EXPERIENCE_LEVELS: ({
		lookupType = 'job_post'
	}: {
		lookupType: LookupsType;
	}): string => `${SHARED_LOOKUP_PATH}/experience-levels?type=${lookupType}}`,
	SKILLS: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${SHARED_LOOKUP_PATH}/skills?type=${lookupType}}`,
	CERTIFICATES: ({
		lookupType = 'job_post'
	}: {
		lookupType: LookupsType;
	}): string => `${SHARED_LOOKUP_PATH}/certifications?type=${lookupType}}`,
	GENDERS: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${SHARED_LOOKUP_PATH}/genders?type=${lookupType}}`,
	MARITAL_STATUS: ({
		lookupType = 'job_post'
	}: {
		lookupType: LookupsType;
	}): string => `${SHARED_LOOKUP_PATH}/marital-statuses?type=${lookupType}}`,
	VISA_STATUS: ({
		lookupType = 'job_post'
	}: {
		lookupType: LookupsType;
	}): string => `${SHARED_LOOKUP_PATH}/visa-statuses?type=${lookupType}}`,
	LANGUAGES: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${SHARED_LOOKUP_PATH}/languages?type=${lookupType}}`,
	VISA_STATUSES: ({
		lookupType = 'job_post'
	}: {
		lookupType: LookupsType;
	}): string => `${SHARED_LOOKUP_PATH}/visa-statuses?type=${lookupType}}`,
	AGE_GROUP: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${SHARED_LOOKUP_PATH}/age-groups?type=${lookupType}}`,
	LOCATIONS: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${SHARED_LOOKUP_PATH}/locations?type=${lookupType}}`,
	BENEFITS: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${SHARED_LOOKUP_PATH}/benefits?type=${lookupType}}`,
	JOB_TYPES: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${SHARED_LOOKUP_PATH}/job-types?type=${lookupType}}`,
	CURRENCIES: ({
		lookupType = 'job_post'
	}: {
		lookupType: LookupsType;
	}): string => `${SHARED_LOOKUP_PATH}/currencies?type=${lookupType}}`,
	TIME_ZONE: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${SHARED_LOOKUP_PATH}/time-zone?type=${lookupType}}`,
	COMPANIES: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${SHARED_LOOKUP_PATH}/companies?type=${lookupType}}`,
	REJECTION_REASONS: ({
		lookupType = 'job_post'
	}: {
		lookupType: LookupsType;
	}): string => `${SHARED_LOOKUP_PATH}/rejection-reasons?type=${lookupType}}`
};

export const REMINDERS_API_LINKS = {
	REMINDERS_LIST_API: '/sla-reminders?category=General&',
	REMINDERS_ACTIONS_API: '/sla-reminders/actions?page=1',
	REMINDERS_CREATE_API: '/sla-reminders',
	REMINDERS_UPDATE_API: ({id}: {id?: string}): string =>
		`/sla-reminders/${id}`,
	REMINDERS_GET_BY_ID_API: ({reminderId}: {reminderId?: string}): string =>
		`/sla-reminders/${reminderId}`,
	REMINDERS_DELETE_API: ({id}: {id: string}): string => `/sla-reminders/${id}`
};

export const ROLES_LINKS = {
	GET_ALL_ROLES: '/roles',
	DELETE_ROLE: (roleId: string): string => `/roles/${roleId}?_restore=false`,
	RESTORE_ROLE: (roleId: string): string => `/roles/${roleId}?_restore=true`
};

export const THEME_API_URLS = {
	UPDATE_THEME: '/theme-settings'
};

export const DYNAMIC_DOCUMENTS_API_LINKS = {
	DYNAMIC_DOCUMENTS_LIST: '/dynamic-documents',
	DYNAMIC_DOCUMENTS_DELETE: ({
		_id,
		deleted
	}: {
		_id: string;
		deleted: boolean;
	}): string => `/dynamic-documents/${_id}?_restore=${deleted}`,
	DYNAMIC_DOCUMENTS_VARIABLES: '/dynamic-documents/variables',
	DYNAMIC_DOCUMENTS_APPLICATION_STAGES_VARIABLES:
		'/application-stages/checklist/variables',
	DYNAMIC_DOCUMENTS_CREATE: '/dynamic-documents',
	DYNAMIC_DOCUMENTS_UPDATE: ({id}: {id?: string}): string =>
		`/dynamic-documents/${id}`,
	DYNAMIC_DOCUMENTS_GET_BY_ID: ({id}: {id?: string}): string =>
		`/dynamic-documents/${id}`
};

export const INVIEWS_API_LINKS = {
	GET_INVIEWS_TARGET_PROFILES: '/target-profile',
	DELETE_INVIEWS_TARGET_PROFILE: ({
		targetProfileId
	}: {
		targetProfileId: string;
	}): string => `/target-profile/${targetProfileId}`,
	GET_TARGET_PROFILE_POST_DESCRIPTIONS: ({
		targetProfileType
	}: {
		targetProfileType: string;
	}): string => `/integrations/inviews/${targetProfileType}/post-description`,
	GET_TARGET_PROFILE_TYPES: '/target-profile/types',
	GET_TARGET_PROFILE_BY_ID: ({id}: {id: string}): string =>
		`/target-profile/${id}`,
	CREATE_INVIEWS_TARGET_PROFILE: '/target-profile',
	UPDATE_INVIEWS_TARGET_PROFILE: ({id}: {id: string}): string =>
		`/target-profile/${id}`
};
