export const SETTINGS_API_LINKS = {
	SETTINGS_CHANGE_PASSWORD: '/settings/users/change-password',
	NOTIFICATION_SETTINGS: '/settings/employers/notification-settings',
	ASSESSMENT_INVITATION:
		'/settings/users/jobseeker/{jobseekerId}/assessment-invitation'
};

export const JOB_TEMPLATES_LINKS = {
	JOB_TEMPLATES_LIST: '/jobs-management/job-templates',
	CREATE_JOB_TEMPLATE: '/jobs-management/job-templates',
	DELETE_JOB_TEMPLATE: (jobTemplateId: string): string =>
		`/jobs-management/job-templates/${jobTemplateId}`,
	GET_JOB_TEMPLATE_DATA: (jobTemplateId: string): string =>
		`/jobs-management/job-templates/${jobTemplateId}`,
	UPDATE_JOB_TEMPLATE: (jobTemplateId: string): string =>
		`/jobs-management/job-templates/${jobTemplateId}`
};

export const LOCATIONS_LINKS = {
	LOCATIONS_LIST: '/jobs-management/employer-lookups/locations',
	CREATE_LOCATION: '/jobs-management/employer-lookups/locations',
	DELETE_LOCATION: (jobTemplateId: string): string =>
		`/jobs-management/employer-lookups/locations/${jobTemplateId}`,
	GET_LOCATION_DATA: (jobTemplateId: string): string =>
		`/jobs-management/employer-lookups/locations/${jobTemplateId}`,
	UPDATE_LOCATION: (jobTemplateId: string): string =>
		`/jobs-management/employer-lookups/locations/${jobTemplateId}`
};

export const SETTINGS_EMPLOYERS = {
	EMPLOYER_TEAM_MEMBER: '/settings/employers/team',
	ALL_PARTNERS_LIST: '/settings/employers',
	TOP_PARTNERS_LIST: '/jobs-management/employer-job/top',
	EMPLOYER_COMPANY_NAMES: '/settings/employers/company-names'
};

export const OFFERS_SETTINGS_API_LINKS = {
	GET_OFFER_LETTERS: '/jobs-management/offer-letters',
	CREATE_OFFER_LETTER: '/jobs-management/offer-letters',
	GET_OFFER_LETTER: '/jobs-management/offer-letters/{id}',
	EDIT_OFFER_LETTER: '/jobs-management/offer-letters/{id}',
	DELETE_OFFER_LETTER: '/jobs-management/offer-letters/{id}',
	GET_OFFER_LETTERS_VARIABLES: '/jobs-management/offer-letter-variables'
};

export const DICTIONARY_LINKS = {
	GET_DICTIONARY_CATEGORIES: '/settings/translations/categories',
	GET_DICTIONARY_TRANSLATIONS: '/settings/translations',
	CREATE_DICTIONARY_TRANSLATIONS: '/settings/translations',
	EDIT_DICTIONARY_TRANSLATIONS: (dictionaryId: string): string =>
		`/settings/translations/${dictionaryId}`,
	DELETE_DICTIONARY_TRANSLATIONS: (dictionaryId: string): string =>
		`/settings/translations/${dictionaryId}`,
	GET_TRANSLATION_BY_LANG: '/settings/translations/by-lang',
	SYNC_TRANSLATION: '/settings/translations/sync'
};
