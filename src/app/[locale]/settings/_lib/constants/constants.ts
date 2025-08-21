export const SETTINGS_ROUTES = {
	SECURITY: '/settings/security',
	GENERAL: '/settings/general',
	NOTIFICATION_SETTINGS: '/settings/notification-settings',
	DICTIONARY_SETTINGS: '/settings/dictionary'
};

export const LOOKUPS = {
	LOCATIONS: '/settings/locations/list'
};

export const OFFER_SETTINGS_ROUTES = {
	OFFER_LETTERS: '/settings/offer-letters/list',
	ADD_OFFER_LETTER: '/settings/offer-letters/add-offer-letter',
	EDIT_OFFER_LETTER:
		'/settings/offer-letters/edit-offer-letter/[offerLetterId]'
};

export const JOB_TEMPLATE_SETTINGS_ROUTES = {
	JOB_TEMPLATES: '/settings/job-templates/list',
	ADD_JOB_TEMPLATE: '/settings/job-templates/add-job-template',
	EDIT_JOB_TEMPLATE:
		'/settings/job-templates/edit-job-template/[jobTemplateId]'
};

export const EMPLOYEES_SETTINGS_ROUTES = {
	EMPLOYEES: '/settings/employees',
	NEW_EMPLOYEE: '/settings/employees/add-employee',
	EDIT_EMPLOYEE: '/settings/employees/edit-employee/[employeeId]'
};

export const THEME_SETTINGS_ROUTES = {
	LOGO_AND_THEME: '/settings/theme/logo-and-theme',
	WEBSITE_SOCIAL_MEDIA: '/settings/theme/website-social-media'
};
