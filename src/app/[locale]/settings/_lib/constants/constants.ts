export const SETTINGS_ROUTES = {
	SECURITY: '/settings/security',
	GENERAL: '/settings/general',
	NOTIFICATION_SETTINGS: '/settings/notification-settings',
	DICTIONARY_SETTINGS: '/settings/dictionary',
	ADMIN_ACCESS_REQUESTS: '/settings/access-requests'
};

export const LOOKUPS = {
	LOCATIONS: '/settings/locations/list'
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

//
export const USERS_SETTINGS_ROUTES = {
	USER_ROLES: '/admin/roles',
	USERS: '/admin/users/list',
	GRANTED_USERS: '/admin/users/granted-users',
	GROUP_USERS: '/admin/users/group-users'
};

export const ADMIN_SETTINGS_ROUTES = {
	ACCESS_REQUESTS: '/admin/access-requests',
	HIRING_PROGRAM: '/admin/hiring-program',
	ORG_STRUCTURE: '/admin/org-structure',
	DROPDOWN_VALUES: '/admin/dropdown-values',
	BANNED_CANDIDATES: '/admin/banned-candidates',
	OFFER_SETTINGS: '/admin/offer-settings',
	EXTRA_FIELDS: '/admin/extra-fields',
	JOB_VACANCY_REQUISITION: '/admin/job-settings/job-vacancy-requisition',
	ALERT_TEMPLATES: '/admin/alert-templates',
	JOB_TEMPLATES: '/admin/job-templates',
	DYNAMIC_DOCUMENTS: '/admin/dynamic-documents',
	STAGES_BUILDER: '/admin/stages-builder',
	THEME: '/admin/settings/theme',
	JOB_QUESTION_BUILDER: '/admin/job-question-builder',
	EVALUATION_FORM: '/admin/evaluation-form',
	INVIEWS: '/admin/inviews',
	SURVEY_BUILDER: '/admin/survey-builder',
	VISA_MANAGEMENT: '/admin/visa-management',
	REMINDERS: '/admin/reminders',
	JOB_EXTRA_FIELDS: '/admin/job-extra-fields',
	EXPORTABLE_FIELDS: '/admin/exportable-fields',
	SORTING_CRITERIA: '/admin/sorting-criteria',
	DICTIONARY: '/admin/dictionary',
	ASSESSMENT_BUILDER: '/admin/assessment-builder',
	AUDIT_LOG: '/admin/audit-log',
	AUDIT_LOG_SECURITY: '/admin/audit-log/security'
};

export const DROPDOWN_VALUES_ROUTES = {
	JOB_SEEKER: '/admin/dropdown-values/job-seeker',
	JOB_POST: '/admin/dropdown-values/job-post',
	INTERNAL_DATABASE: '/admin/dropdown-values/internal-database',
	MULTI_EMPLOYER: '/admin/dropdown-values/multi-employer'
};

export const COMMON_DROPDOWN_FIELDS = {
	SECTORS: 'sectors',
	FUNCTIONAL_AREAS: 'functional-areas',
	COUNTRIES_AND_CITIES: 'countries-and-cities',
	EDUCATION_LEVELS: 'education-levels',
	EXPERIENCE_LEVEL: 'experience-level',
	GENDERS: 'genders',
	MARITAL_STATUS: 'marital-status',
	VISA_STATUS: 'visa-status',
	SKILLS: 'skills',
	LANGUAGES: 'languages',
	NOTICE_PERIODS: 'notice-periods'
};
