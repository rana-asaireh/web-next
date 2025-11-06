import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IWebsiteSettings} from '../models/website-settings.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {COMMON_DROPDOWN_FIELDS} from './constants';

export const SETTINGS_ROUTES = {
	SECURITY: '/settings/security',
	GENERAL: '/settings/general',
	NOTIFICATION_SETTINGS: '/settings/notification-settings',
	DICTIONARY_SETTINGS: '/settings/dictionary',
	USER_ROLES: '/settings/roles',
	QUESTION_BUILDER: '/settings/question-builder'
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

export const DYNAMIC_DOCUMENTS_ROUTES = {
	DYNAMIC_DOCUMENTS_UPDATE: `/settings/dynamic-documents/update/[dynamicDocumentId]`
};

export const USERS_SETTINGS_ROUTES = {
	USER_ROLES: '/admin/roles',
	USERS_LIST: '/admin/users/list',
	USERS: '/admin/users',
	GRANTED_USERS: '/admin/users/granted-users',
	GROUP_USERS: '/admin/users/group-users',
	USER_ROLES_UPDATE: '/admin/roles/update',
	USER_ROLES_CREATE: '/admin/roles/create'
};

export const ADMIN_SETTINGS_ROUTES = {
	ADMIN_USERS: ({
		websiteSettings,
		permissions
	}: {
		websiteSettings?: IWebsiteSettings;
		permissions: string[];
	}): string => {
		const {delegation_feature} = websiteSettings || {};
		const isHasViewUsersGroup = hasPermissions({
			requiredPermissions: [USER_PERMISSIONS.USER_GROUP_LIST],
			userPermissions: permissions
		});

		return delegation_feature && isHasViewUsersGroup
			? USERS_SETTINGS_ROUTES.USERS_LIST
			: USERS_SETTINGS_ROUTES.USERS;
	},
	ACCESS_REQUESTS: '/admin/access-requests',
	HIRING_PROGRAM: '/admin/hiring-program',
	ORG_STRUCTURE: '/admin/org-structure',
	DROPDOWN_VALUES: '/admin/dropdown-values',
	BANNED_CANDIDATES: '/admin/banned-candidates',
	OFFER_SETTINGS: '/settings/offer-settings',
	EXTRA_FIELDS: '/admin/extra-fields',
	JOB_VACANCY_REQUISITION: '/admin/job-settings/job-vacancy-requisition',
	ALERT_TEMPLATES: '/admin/alert-templates',
	JOB_TEMPLATES: '/admin/job-templates',
	DYNAMIC_DOCUMENTS_LIST: '/settings/dynamic-documents/list',
	DYNAMIC_DOCUMENTS_UPDATE: (docId: string): string =>
		`/settings/dynamic-documents/update/${docId}`,
	DYNAMIC_DOCUMENTS_CREATE: '/settings/dynamic-documents/create',
	STAGES_BUILDER: '/admin/stages-builder',
	THEME: '/admin/settings/theme',
	JOB_QUESTION_BUILDER: '/admin/job-question-builder',
	EVALUATION_FORM: '/admin/evaluation-form',
	INVIEWS: '/admin/inviews',
	SURVEY_BUILDER: '/admin/survey-builder',
	VISA_MANAGEMENT: '/admin/visa-management',
	REMINDERS: '/settings/reminders',
	JOB_EXTRA_FIELDS: '/admin/job-extra-fields',
	EXPORTABLE_FIELDS: '/admin/exportable-fields',
	SORTING_CRITERIA: '/admin/sorting-criteria',
	DICTIONARY: '/admin/dictionary',
	ASSESSMENT_BUILDER: '/admin/assessment-builder',
	AUDIT_LOG: '/admin/audit-log',
	AUDIT_LOG_SECURITY: '/admin/audit-log/security'
};

export const JOBSEEKER_SETTINGS_ROUTES = {
	CHANGE_PASSWORD: '/user-settings/change-password',
	CHANGE_PROFILE_PICTURE: '/user-settings/change-profile-picture',
	CHANGE_SECURITY_SETTINGS: '/user-settings/change-security-settings',
	CHANGE_PRIVACY_SETTINGS: '/user-settings/change-privacy-settings',
	CHANGE_INTEGRATION_SETTINGS: '/user-settings/integration-settings',
	UPDATE_EMPLOYER_PROFILE: '/user-settings/update-employer-profile',
	LOGIN_ACTIVITY: '/user-settings/login-activity'
};

export const DROPDOWN_VALUES_ROUTES = {
	JOB_SEEKER: '/admin/dropdown-values/job-seeker',
	JOB_POST: '/admin/dropdown-values/job-post',
	INTERNAL_DATABASE: '/admin/dropdown-values/internal-database',
	MULTI_EMPLOYER: '/admin/dropdown-values/multi-employer'
};

export const JOB_SEEKER_DROPDOWN_ROUTES = {
	SECTORS: `${DROPDOWN_VALUES_ROUTES.JOB_SEEKER}/${COMMON_DROPDOWN_FIELDS.SECTORS}`,
	FUNCTIONAL_AREAS: `${DROPDOWN_VALUES_ROUTES.JOB_SEEKER}/${COMMON_DROPDOWN_FIELDS.FUNCTIONAL_AREAS}`,
	COUNTRIES_AND_CITIES: `${DROPDOWN_VALUES_ROUTES.JOB_SEEKER}/${COMMON_DROPDOWN_FIELDS.COUNTRIES_AND_CITIES}`,
	EDUCATION_LEVELS: `${DROPDOWN_VALUES_ROUTES.JOB_SEEKER}/${COMMON_DROPDOWN_FIELDS.EDUCATION_LEVELS}`,
	UNIVERSITIES: `${DROPDOWN_VALUES_ROUTES.JOB_SEEKER}/universities`,
	STUDY_MAJORS: `${DROPDOWN_VALUES_ROUTES.JOB_SEEKER}/study-majors`,
	EXPERIENCE_LEVEL: `${DROPDOWN_VALUES_ROUTES.JOB_SEEKER}/${COMMON_DROPDOWN_FIELDS.EXPERIENCE_LEVEL}`,
	GENDERS: `${DROPDOWN_VALUES_ROUTES.JOB_SEEKER}/${COMMON_DROPDOWN_FIELDS.GENDERS}`,
	MARITAL_STATUS: `${DROPDOWN_VALUES_ROUTES.JOB_SEEKER}/${COMMON_DROPDOWN_FIELDS.MARITAL_STATUS}`,
	VISA_STATUS: `${DROPDOWN_VALUES_ROUTES.JOB_SEEKER}/${COMMON_DROPDOWN_FIELDS.VISA_STATUS}`,
	SKILLS: `${DROPDOWN_VALUES_ROUTES.JOB_SEEKER}/${COMMON_DROPDOWN_FIELDS.SKILLS}`,
	LANGUAGES: `${DROPDOWN_VALUES_ROUTES.JOB_SEEKER}/${COMMON_DROPDOWN_FIELDS.LANGUAGES}`,
	HIRING_SOURCES: `${DROPDOWN_VALUES_ROUTES.JOB_SEEKER}/hiring-sources`,
	HIRING_TYPES: `${DROPDOWN_VALUES_ROUTES.JOB_SEEKER}/hiring-types`,
	VISA_MANAGEMENT: `${DROPDOWN_VALUES_ROUTES.JOB_SEEKER}/visa-management`,
	LOCATIONS: `${DROPDOWN_VALUES_ROUTES.JOB_SEEKER}/locations`,
	NOTICE_PERIODS: `${DROPDOWN_VALUES_ROUTES.JOB_SEEKER}/${COMMON_DROPDOWN_FIELDS.NOTICE_PERIODS}`,
	EXPECTED_SALARY_PERCENTAGE_RANGES: `${DROPDOWN_VALUES_ROUTES.JOB_SEEKER}/expected-salary-percentage-ranges`
};

export const JOB_POST_DROPDOWN_ROUTES = {
	COMPANIES: `${DROPDOWN_VALUES_ROUTES.JOB_POST}/companies`,
	SECTORS: `${DROPDOWN_VALUES_ROUTES.JOB_POST}/${COMMON_DROPDOWN_FIELDS.SECTORS}`,
	FUNCTIONAL_AREAS: `${DROPDOWN_VALUES_ROUTES.JOB_POST}/${COMMON_DROPDOWN_FIELDS.FUNCTIONAL_AREAS}`,
	DEPARTMENTS: `${DROPDOWN_VALUES_ROUTES.JOB_POST}/departments`,
	COUNTRIES_AND_CITIES: `${DROPDOWN_VALUES_ROUTES.JOB_POST}/${COMMON_DROPDOWN_FIELDS.COUNTRIES_AND_CITIES}`,
	EDUCATION_LEVELS: `${DROPDOWN_VALUES_ROUTES.JOB_POST}/${COMMON_DROPDOWN_FIELDS.EDUCATION_LEVELS}`,
	EXPERIENCE_LEVEL: `${DROPDOWN_VALUES_ROUTES.JOB_POST}/${COMMON_DROPDOWN_FIELDS.EXPERIENCE_LEVEL}`,
	JOB_TYPES: `${DROPDOWN_VALUES_ROUTES.JOB_POST}/job-types`,
	GENDERS: `${DROPDOWN_VALUES_ROUTES.JOB_POST}/${COMMON_DROPDOWN_FIELDS.GENDERS}`,
	MARITAL_STATUS: `${DROPDOWN_VALUES_ROUTES.JOB_POST}/${COMMON_DROPDOWN_FIELDS.MARITAL_STATUS}`,
	VISA_STATUS: `${DROPDOWN_VALUES_ROUTES.JOB_POST}/${COMMON_DROPDOWN_FIELDS.VISA_STATUS}`,
	SKILLS: `${DROPDOWN_VALUES_ROUTES.JOB_POST}/${COMMON_DROPDOWN_FIELDS.SKILLS}`,
	LANGUAGES: `${DROPDOWN_VALUES_ROUTES.JOB_POST}/${COMMON_DROPDOWN_FIELDS.LANGUAGES}`,
	BENEFITS: `${DROPDOWN_VALUES_ROUTES.JOB_POST}/benefits`,
	CERTIFICATES: `${DROPDOWN_VALUES_ROUTES.JOB_POST}/certificates`,
	AGE_GROUPS: `${DROPDOWN_VALUES_ROUTES.JOB_POST}/age-groups`,
	NOTICE_PERIODS: `${DROPDOWN_VALUES_ROUTES.JOB_POST}/${COMMON_DROPDOWN_FIELDS.NOTICE_PERIODS}`,
	REJECTION_REASONS: `${DROPDOWN_VALUES_ROUTES.JOB_POST}/rejection-reasons`,
	HOSPITALS: `${DROPDOWN_VALUES_ROUTES.JOB_POST}/hospitals`,
	CONTRACT_TYPES: `${DROPDOWN_VALUES_ROUTES.JOB_POST}/contract-types`,
	CONTRACT_PERIODS: `${DROPDOWN_VALUES_ROUTES.JOB_POST}/contract-periods`
};

export const INTERNAL_DATABASE_DROPDOWN_ROUTES = {
	CURRENT_STATUSES: `${DROPDOWN_VALUES_ROUTES.INTERNAL_DATABASE}/current-statuses`,
	PERFORMANCE_RESULTS: `${DROPDOWN_VALUES_ROUTES.INTERNAL_DATABASE}/performance-results`,
	KEY_TALENTS: `${DROPDOWN_VALUES_ROUTES.INTERNAL_DATABASE}/key-talents`,
	CATEGORIES: `${DROPDOWN_VALUES_ROUTES.INTERNAL_DATABASE}/categories`,
	PRODUCTS: `${DROPDOWN_VALUES_ROUTES.INTERNAL_DATABASE}/products`,
	SPECIALTIES: `${DROPDOWN_VALUES_ROUTES.INTERNAL_DATABASE}/specialties`,
	PROJECT_FIELDS: `${DROPDOWN_VALUES_ROUTES.INTERNAL_DATABASE}/project-fields`,
	PROJECT_SUBFIELDS: `${DROPDOWN_VALUES_ROUTES.INTERNAL_DATABASE}/project-subfields`,
	SPECIALTIES_TYPES: `${DROPDOWN_VALUES_ROUTES.INTERNAL_DATABASE}/specialties-types`,
	SPECIALTIES_LEVELS: `${DROPDOWN_VALUES_ROUTES.INTERNAL_DATABASE}/specialties-levels`
};

export const MULTI_EMPLOYER_DROPDOWN_ROUTES = {
	COMPANY_SIZES: `${DROPDOWN_VALUES_ROUTES.MULTI_EMPLOYER}/company-sizes`,
	COMPANY_CLASSIFICATIONS: `${DROPDOWN_VALUES_ROUTES.MULTI_EMPLOYER}/company-classifications`,
	COMPANY_TYPES: `${DROPDOWN_VALUES_ROUTES.MULTI_EMPLOYER}/company-types`
};

export const OFFER_SETTINGS_ROUTES = {
	OFFER_LETTER: `${ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS}/offer-letter`,
	ROUTING_DOCS_LIST: `${ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS}/routing-docs/list`,
	ROUTING_DOCS_CREATE: `${ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS}/routing-docs/create`,
	ROUTING_DOCS_UPDATE: (routingDocId: string): string =>
		`${ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS}/routing-docs/update/${routingDocId}`,
	OFFER_REQUISITION: `${ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS}/offer-requisition`,
	SALARY_SCALE: `${ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS}/salary-scale`,
	SALARY_SCALE_STRUCTURE: `${ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS}/salary-scale/structure`,
	SALARY_RANGE: `${ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS}/salary-scale/salary-range`,
	BENEFITS: `${ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS}/salary-scale/benefits`,
	// TODO:: TO BE REMOVED (OLD)
	OFFER_LETTERS: '/settings/offer-letters/list',
	ADD_OFFER_LETTER: '/settings/offer-letters/add-offer-letter',
	EDIT_OFFER_LETTER:
		'/settings/offer-letters/edit-offer-letter/[offerLetterId]'
};

export const EXTRA_FIELDS_ROUTES = {
	INTERVIEW_FORM: `${ADMIN_SETTINGS_ROUTES.EXTRA_FIELDS}/interview-form`,
	FACE_TO_FACE_INTERVIEW: `${ADMIN_SETTINGS_ROUTES.EXTRA_FIELDS}/face-to-face-interview`
};

export const EVALUATION_FORM_ROUTES = {
	LIST: `${ADMIN_SETTINGS_ROUTES.EVALUATION_FORM}/list`,
	LAYOUT: `${ADMIN_SETTINGS_ROUTES.EVALUATION_FORM}/layout`,
	THEME: `${ADMIN_SETTINGS_ROUTES.EVALUATION_FORM}/theme`
};

export const SURVEY_BUILDER_ROUTES = {
	LIST: `${ADMIN_SETTINGS_ROUTES.SURVEY_BUILDER}/survey-builder-list`,
	LAYOUT: `${ADMIN_SETTINGS_ROUTES.SURVEY_BUILDER}/layout`,
	THEME: `${ADMIN_SETTINGS_ROUTES.SURVEY_BUILDER}/theme`
};

export const EXPORTABLE_FIELDS_ROUTES = {
	JOB_POST: `${ADMIN_SETTINGS_ROUTES.EXPORTABLE_FIELDS}/job-post`,
	JOB_APPLICATION: `${ADMIN_SETTINGS_ROUTES.EXPORTABLE_FIELDS}/job-application`
};

export const THEME_SETTINGS_ROUTES = {
	LOGO_AND_THEME: '/settings/branding-theme/logo-and-theme',
	//TODO: to be changed after implement social media page
	WEBSITE_SOCIAL_MEDIA:
		'/admin/settings/theme?selected_tab=website_social_media'
};
export const DYNAMIC_ROUTING_DOCS_ROUTES = {
	ROUTING_DOCS_UPDATE: `${ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS}/routing-docs/update/[routingDocId]`
};
