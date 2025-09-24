import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IWebsiteSettings} from '../models/website-settings.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {COMMON_DROPDOWN_FIELDS} from './constants';

export const SETTINGS_ROUTES = {
	SECURITY: '/settings/security',
	GENERAL: '/settings/general',
	NOTIFICATION_SETTINGS: '/settings/notification-settings',
	DICTIONARY_SETTINGS: '/settings/dictionary'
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

export const USERS_SETTINGS_ROUTES = {
	USER_ROLES: '/admin/roles',
	USERS_LIST: '/admin/users/list',
	USERS: '/admin/users',
	GRANTED_USERS: '/admin/users/granted-users',
	GROUP_USERS: '/admin/users/group-users'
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

export const JOBSEEKER_SETTINGS_ROUTES = {
	CHANGE_PASSWORD: '/user-settings/change-password',
	CHANGE_PROFILE_PICTURE: '/user-settings/change-profile-picture',
	CHANGE_SECURITY_SETTINGS: '/user-settings/change-security-settings',
	CHANGE_PRIVACY_SETTINGS: '/user-settings/change-privacy-settings',
	CHANGE_INTEGRATION_SETTINGS: '/user-settings/integration-settings',
	UPDATE_EMPLOYER_PROFILE: '/user-settings/update-employer-profile',
	LOGIN_ACTIVITY: '/user-settings/login-activity'
};

export const LOOKUPS_VALUES_ROUTES = {
	JOB_SEEKER: '/settings/lookups/job_seeker',
	JOB_POST: '/settings/lookups/job_post',
	INTERNAL_DATABASE: '/admin/dropdown-values/internal-database',
	MULTI_EMPLOYER: '/admin/dropdown-values/multi-employer',
	LOOKUPS_DYNAMIC_ROUTE: '/settings/lookups/[lookupType]/[lookupValue]'
};

export const JOB_SEEKER_LOOKUPS_ROUTES = {
	SECTORS: `${LOOKUPS_VALUES_ROUTES.JOB_SEEKER}/${COMMON_DROPDOWN_FIELDS.SECTORS}`,
	FUNCTIONAL_AREAS: `${LOOKUPS_VALUES_ROUTES.JOB_SEEKER}/${COMMON_DROPDOWN_FIELDS.FUNCTIONAL_AREAS}`,
	COUNTRIES_AND_CITIES: `${LOOKUPS_VALUES_ROUTES.JOB_SEEKER}/${COMMON_DROPDOWN_FIELDS.COUNTRIES_AND_CITIES}`,
	EDUCATION_LEVELS: `${LOOKUPS_VALUES_ROUTES.JOB_SEEKER}/${COMMON_DROPDOWN_FIELDS.EDUCATION_LEVELS}`,
	UNIVERSITIES: `${LOOKUPS_VALUES_ROUTES.JOB_SEEKER}/universities`,
	STUDY_MAJORS: `${LOOKUPS_VALUES_ROUTES.JOB_SEEKER}/study-majors`,
	EXPERIENCE_LEVEL: `${LOOKUPS_VALUES_ROUTES.JOB_SEEKER}/${COMMON_DROPDOWN_FIELDS.EXPERIENCE_LEVEL}`,
	GENDERS: `${LOOKUPS_VALUES_ROUTES.JOB_SEEKER}/${COMMON_DROPDOWN_FIELDS.GENDERS}`,
	MARITAL_STATUS: `${LOOKUPS_VALUES_ROUTES.JOB_SEEKER}/${COMMON_DROPDOWN_FIELDS.MARITAL_STATUS}`,
	VISA_STATUS: `${LOOKUPS_VALUES_ROUTES.JOB_SEEKER}/${COMMON_DROPDOWN_FIELDS.VISA_STATUS}`,
	SKILLS: `${LOOKUPS_VALUES_ROUTES.JOB_SEEKER}/${COMMON_DROPDOWN_FIELDS.SKILLS}`,
	LANGUAGES: `${LOOKUPS_VALUES_ROUTES.JOB_SEEKER}/${COMMON_DROPDOWN_FIELDS.LANGUAGES}`,
	HIRING_SOURCES: `${LOOKUPS_VALUES_ROUTES.JOB_SEEKER}/hiring-sources`,
	HIRING_TYPES: `${LOOKUPS_VALUES_ROUTES.JOB_SEEKER}/hiring-types`,
	VISA_MANAGEMENT: `${LOOKUPS_VALUES_ROUTES.JOB_SEEKER}/visa-management`,
	LOCATIONS: `${LOOKUPS_VALUES_ROUTES.JOB_SEEKER}/locations`,
	NOTICE_PERIODS: `${LOOKUPS_VALUES_ROUTES.JOB_SEEKER}/${COMMON_DROPDOWN_FIELDS.NOTICE_PERIODS}`,
	EXPECTED_SALARY_PERCENTAGE_RANGES: `${LOOKUPS_VALUES_ROUTES.JOB_SEEKER}/expected-salary-percentage-ranges`
};

export const JOB_POST_LOOKUPS_ROUTES = {
	COMPANIES: `${LOOKUPS_VALUES_ROUTES.JOB_POST}/companies`,
	SECTORS: `${LOOKUPS_VALUES_ROUTES.JOB_POST}/${COMMON_DROPDOWN_FIELDS.SECTORS}`,
	FUNCTIONAL_AREAS: `${LOOKUPS_VALUES_ROUTES.JOB_POST}/${COMMON_DROPDOWN_FIELDS.FUNCTIONAL_AREAS}`,
	DEPARTMENTS: `${LOOKUPS_VALUES_ROUTES.JOB_POST}/departments`,
	COUNTRIES_AND_CITIES: `${LOOKUPS_VALUES_ROUTES.JOB_POST}/${COMMON_DROPDOWN_FIELDS.COUNTRIES_AND_CITIES}`,
	EDUCATION_LEVELS: `${LOOKUPS_VALUES_ROUTES.JOB_POST}/${COMMON_DROPDOWN_FIELDS.EDUCATION_LEVELS}`,
	EXPERIENCE_LEVEL: `${LOOKUPS_VALUES_ROUTES.JOB_POST}/${COMMON_DROPDOWN_FIELDS.EXPERIENCE_LEVEL}`,
	JOB_TYPES: `${LOOKUPS_VALUES_ROUTES.JOB_POST}/job-types`,
	GENDERS: `${LOOKUPS_VALUES_ROUTES.JOB_POST}/${COMMON_DROPDOWN_FIELDS.GENDERS}`,
	MARITAL_STATUS: `${LOOKUPS_VALUES_ROUTES.JOB_POST}/${COMMON_DROPDOWN_FIELDS.MARITAL_STATUS}`,
	VISA_STATUS: `${LOOKUPS_VALUES_ROUTES.JOB_POST}/${COMMON_DROPDOWN_FIELDS.VISA_STATUS}`,
	SKILLS: `${LOOKUPS_VALUES_ROUTES.JOB_POST}/${COMMON_DROPDOWN_FIELDS.SKILLS}`,
	LANGUAGES: `${LOOKUPS_VALUES_ROUTES.JOB_POST}/${COMMON_DROPDOWN_FIELDS.LANGUAGES}`,
	BENEFITS: `${LOOKUPS_VALUES_ROUTES.JOB_POST}/benefits`,
	CERTIFICATES: `${LOOKUPS_VALUES_ROUTES.JOB_POST}/certificates`,
	AGE_GROUPS: `${LOOKUPS_VALUES_ROUTES.JOB_POST}/age-groups`,
	NOTICE_PERIODS: `${LOOKUPS_VALUES_ROUTES.JOB_POST}/${COMMON_DROPDOWN_FIELDS.NOTICE_PERIODS}`,
	REJECTION_REASONS: `${LOOKUPS_VALUES_ROUTES.JOB_POST}/rejection-reasons`,
	HOSPITALS: `${LOOKUPS_VALUES_ROUTES.JOB_POST}/hospitals`,
	CONTRACT_TYPES: `${LOOKUPS_VALUES_ROUTES.JOB_POST}/contract-types`,
	CONTRACT_PERIODS: `${LOOKUPS_VALUES_ROUTES.JOB_POST}/contract-periods`
};

export const INTERNAL_DATABASE_DROPDOWN_ROUTES = {
	CURRENT_STATUSES: `${LOOKUPS_VALUES_ROUTES.INTERNAL_DATABASE}/current-statuses`,
	PERFORMANCE_RESULTS: `${LOOKUPS_VALUES_ROUTES.INTERNAL_DATABASE}/performance-results`,
	KEY_TALENTS: `${LOOKUPS_VALUES_ROUTES.INTERNAL_DATABASE}/key-talents`,
	CATEGORIES: `${LOOKUPS_VALUES_ROUTES.INTERNAL_DATABASE}/categories`,
	PRODUCTS: `${LOOKUPS_VALUES_ROUTES.INTERNAL_DATABASE}/products`,
	SPECIALTIES: `${LOOKUPS_VALUES_ROUTES.INTERNAL_DATABASE}/specialties`,
	PROJECT_FIELDS: `${LOOKUPS_VALUES_ROUTES.INTERNAL_DATABASE}/project-fields`,
	PROJECT_SUBFIELDS: `${LOOKUPS_VALUES_ROUTES.INTERNAL_DATABASE}/project-subfields`,
	SPECIALTIES_TYPES: `${LOOKUPS_VALUES_ROUTES.INTERNAL_DATABASE}/specialties-types`,
	SPECIALTIES_LEVELS: `${LOOKUPS_VALUES_ROUTES.INTERNAL_DATABASE}/specialties-levels`
};

export const MULTI_EMPLOYER_DROPDOWN_ROUTES = {
	COMPANY_SIZES: `${LOOKUPS_VALUES_ROUTES.MULTI_EMPLOYER}/company-sizes`,
	COMPANY_CLASSIFICATIONS: `${LOOKUPS_VALUES_ROUTES.MULTI_EMPLOYER}/company-classifications`,
	COMPANY_TYPES: `${LOOKUPS_VALUES_ROUTES.MULTI_EMPLOYER}/company-types`
};

export const OFFER_SETTINGS_ROUTES = {
	OFFER_LETTER: `${ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS}/offer-letter`,
	ROUTING_DOCS: `${ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS}/routing-docs`,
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
