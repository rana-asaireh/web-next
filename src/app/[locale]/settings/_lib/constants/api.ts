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
