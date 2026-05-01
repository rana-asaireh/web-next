import {IWebsiteSettings} from '../models/website-settings.interface';
import {LOOKUPS_VALUES_ROUTES} from '@settings/_lib/constants/lookups.routes.contstants';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {getDefaultSettingsPage} from '@settings/_lib/utils/settings';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {JOB_TEMPLATES_ROUTES} from '@jobs/_lib/constants/routes.constants';

export const SETTINGS_ROUTES = {
	SECURITY: '/settings/security',
	GENERAL: '/settings/general',
	NOTIFICATION_SETTINGS: '/settings/notification-settings',
	DICTIONARY_SETTINGS: '/settings/dictionary',
	USER_ROLES_CREATE: '/settings/roles/create',
	USER_ROLES_UPDATE: '/settings/roles/update/[id]',
	QUESTION_BUILDER: '/settings/question-builder',
	AUDIT_LOG_SETTINGS: '/settings/audit-log',
	USER_ROLES: '/settings/roles',
	AUDIT_LOG_SECURITY_SETTINGS: '/settings/audit-log/security',
	USER_ROLES_VIEW: '/settings/roles/view/[id]',
	JOB_VACANCY_REQUISITION: '/settings/job-vacancy-requisition'
};

export const LOOKUPS = {
	LOCATIONS: '/settings/locations/list'
};

export const JOB_TEMPLATE_SETTINGS_ROUTES = {
	JOB_TEMPLATES: '/settings/job-templates/list',
	ADD_JOB_TEMPLATE: '/settings/job-templates/add-job-template',
	EDIT_JOB_TEMPLATE: '/settings/job-templates/edit-job-template/[jobTemplateId]'
};

export const USERS_SETTINGS_ROUTES = {
	ADMIN_SETTINGS: ({
		user,
		websiteSettings,
		t
	}: {
		user?: IUserFullData;
		websiteSettings?: IWebsiteSettings;
		t: ITranslateFunction;
	}): string => {
		return getDefaultSettingsPage(t, user!, websiteSettings) || '';
	},
	USERS_LIST: '/settings/users/list',
	GRANTED_USERS: '/settings/users/granted-users',
	USERS_GROUP: '/settings/users/users-group'
};

export const ADMIN_SETTINGS_ROUTES = {
	ACCESS_REQUESTS: '/settings/access-requests',
	BANNED_CANDIDATES: '/settings/banned-candidates',
	OFFER_SETTINGS: '/admin/offer-settings',
	BASE_OFFER_SETTINGS: '/settings/offer-settings',
	JOB_TEMPLATES: '/settings/job-templates',
	ALERT_TEMPLATES: '/settings/alert-templates',
	DYNAMIC_DOCUMENTS_LIST: '/settings/dynamic-documents/list',
	DYNAMIC_DOCUMENTS_UPDATE: '/settings/dynamic-documents/update/[dynamicDocumentId]',
	DYNAMIC_DOCUMENTS_CREATE: '/settings/dynamic-documents/create',
	EVALUATION_FORM: '/admin/evaluation-form',
	INVIEWS: '/settings/inviews',
	SURVEY_BUILDER: '/admin/survey-builder',
	REMINDERS: '/settings/reminders',
	EXPORTABLE_FIELDS: '/settings/exportable-fields',
	SORTING_CRITERIA: '/settings/sorting-criteria'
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

export const OFFER_SETTINGS_ROUTES = {
	OFFER_LETTER: `${ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS}/offer-letter`,
	ROUTING_DOCS_LIST: `/settings/offer-settings/routing-docs`,
	ROUTING_DOCS_CREATE: `/settings/offer-settings/routing-docs/create`,
	ROUTING_DOCS_UPDATE: `/settings/offer-settings/routing-docs/update/[routingDocId]`,
	OFFER_REQUISITION: `${ADMIN_SETTINGS_ROUTES.BASE_OFFER_SETTINGS}/offer-requisition`,
	OFFER_REQUISITION_TYPE: `${ADMIN_SETTINGS_ROUTES.BASE_OFFER_SETTINGS}/offer-requisition/[structureType]`,
	SALARY_SCALE: `/settings/offer-settings/salary-scale`,
	SALARY_SCALE_STRUCTURE: `/settings/offer-settings/salary-scale/structure`,
	SALARY_SCALE_UNITS: `/settings/offer-settings/salary-scale/units`,
	SALARY_RANGE: '/settings/offer-settings/salary-scale/salary-range',
	BENEFITS: `${ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS}/salary-scale/benefits`,
	OFFER_LETTERS: '/settings/offer-letters/list',
	ADD_OFFER_LETTER: '/settings/offer-letters/add-offer-letter',
	EDIT_OFFER_LETTER: '/settings/offer-letters/edit-offer-letter/[offerLetterId]',
	OFFER_LETTERS_LIST: `/settings/offer-settings/offer-letter`,
	OFFER_LETTERS_CREATE: `/settings/offer-settings/offer-letter/create`,
	OFFER_LETTERS_UPDATE: '/settings/offer-settings/offer-letter/update/[offerDocId]'
};

export const EVALUATION_FORM_ROUTES = {
	LAYOUT: '/settings/evaluation-form/layout/list',
	THEME: `/settings/evaluation-form/theme`,
	EVALUATION_FORM_LAYOUTS_UPDATE: '/settings/evaluation-form/layout/update/[evaluationFormLayoutId]',
	EVALUATION_FORM_LAYOUTS_CREATE: '/settings/evaluation-form/layout/create',
	LIST: '/settings/evaluation-form/list',
	CREATE: '/settings/evaluation-form/list/create',
	UPDATE: '/settings/evaluation-form/list/update/[id]'
};

// TODO:: TO BE REMOVED
export const SURVEY_BUILDER_ROUTES = {
	LAYOUT: `${ADMIN_SETTINGS_ROUTES.SURVEY_BUILDER}/layout`,
	THEME: `${ADMIN_SETTINGS_ROUTES.SURVEY_BUILDER}/theme`
};

export const EXPORTABLE_FIELDS_ROUTES = {
	JOB_POST: `${ADMIN_SETTINGS_ROUTES.EXPORTABLE_FIELDS}/job-post`,
	JOB_APPLICATION: `${ADMIN_SETTINGS_ROUTES.EXPORTABLE_FIELDS}/job-application`
};

export const THEME_SETTINGS_ROUTES = {
	LOGO_AND_THEME: '/settings/branding-theme/logo-and-theme',
	WEBSITE_SOCIAL_MEDIA: '/settings/branding-theme/website-social-media'
};

export const VISA_MANAGEMENT_SETTINGS_ROUTES = {
	VISA_MANAGEMENT: `/settings/visa-management`,
	CREATE_VISA: `/settings/visa-management/create`,
	UPDATE_VISA: `/settings/visa-management/update/[id]`
};
export const INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES = {
	LIST: '/settings/interview-settings/face-to-face-interview',
	CREATE: '/settings/interview-settings/face-to-face-interview/create',
	UPDATE: '/settings/interview-settings/face-to-face-interview/update/[id]'
};

export const INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES = {
	CREATE_INTERVIEW_EXTRA_FIELDS: '/settings/interview-settings/customizing-interview-fields/create',
	UPDATE_INTERVIEW_EXTRA_FIELDS: '/settings/interview-settings/customizing-interview-fields/update/[id]',
	LIST_INTERVIEW_EXTRA_FIELDS: '/settings/interview-settings/customizing-interview-fields'
};
export const JOB_VACANCY_REQUISITION_ROUTES = {
	JOB_VACANCY_REQUISITION: '/settings/job-vacancy-requisition',
	JOB_VACANCY_REQUISITION_APPROVERS: '/settings/job-vacancy-requisition/[structureType]'
};

export const INVIEWS_SETTINGS_ROUTES = {
	INVIEWS_LIST: '/settings/inviews',
	ADD_INVIEWS_TARGET_PROFILE: '/settings/inviews/add',
	EDIT_INVIEWS_TARGET_PROFILE: '/settings/inviews/edit/[targetProfileId]'
};
export const ASSESSMENT_BUILDER_ROUTES = {
	LIST: '/settings/assessment-builder',
	CREATE: '/settings/assessment-builder/create',
	UPDATE: '/settings/assessment-builder/update/[id]'
};

export const QUESTION_BUILDER_ROUTES = {
	QUESTION_BUILDER_LIST: '/settings/question-builder',
	CREATE_QUESTION_BUILDER: '/settings/question-builder/create',
	EDIT_QUESTION_BUILDER: '/settings/question-builder/update/[id]'
};

export const JOB_EXTRA_FIELDS_ROUTES = {
	CREATE_JOB_EXTRA_FIELDS: '/settings/job-post-extra-fields/create',
	UPDATE_JOB_EXTRA_FIELDS: '/settings/job-post-extra-fields/update/[id]',
	LIST_JOB_EXTRA_FIELDS: '/settings/job-post-extra-fields'
};

export const SETTINGS_SURVEY_BUILDER_ROUTES = {
	LIST: '/settings/survey-builder/list',
	CREATE: '/settings/survey-builder/list/create',
	UPDATE: '/settings/survey-builder/list/update/[id]',
	LAYOUT_LIST: '/settings/survey-builder/layout',
	LAYOUT_CREATE: '/settings/survey-builder/layout/create',
	LAYOUT_UPDATE: '/settings/survey-builder/layout/update/[id]',
	THEME_LIST: '/settings/survey-builder/theme'
};

export const HIRING_PROGRAM_ROUTES = {
	LIST: '/settings/hiring-program',
	CREATE: '/settings/hiring-program/create',
	UPDATE: '/settings/hiring-program/update/[id]'
};

export const PAYMENT_GATEWAY_ROUTES = {
	MOYASAR: '/settings/payment-gateway/moyasar'
};

export const SETTINGS_EVALUATION_FORM_ROUTES = {
	LIST_THEMES: '/settings/evaluation-form/theme'
};

export const ORG_STRUCTURE_SETTINGS_ROUTES = {
	ORG_STRUCTURE: '/settings/org-structure',
	CREATE_ORG_STRUCTURE: '/settings/org-structure/create',
	ORG_STRUCTURE_UNITS_UPDATE: '/settings/org-structure/units/[id]',
	ORG_STRUCTURE_UPDATE: '/settings/org-structure/update/[id]'
};

export const BENEFITS_AND_DEDUCTIONS_ROUTES = {
	LIST: '/settings/offer-settings/salary-scale/benefits',
	CREATE: '/settings/offer-settings/salary-scale/benefits/create',
	UPDATE: '/settings/offer-settings/salary-scale/benefits/update/[id]'
};

const STAGE_TEMPLATES_LIST = '/settings/stages/templates';
const STAGES_LIST = '/settings/stages';

export const SETTINGS_STAGES_ROUTES = {
	STAGES_SETTINGS_ENTRY: (websiteSettings?: IWebsiteSettings): string => {
		if (websiteSettings?.stage_templates_enabled) {
			return STAGE_TEMPLATES_LIST;
		}

		return STAGES_LIST;
	},
	STAGE_TEMPLATES_LIST,
	STAGES_LIST,
	STAGE_TEMPLATE_UPDATE_ROUTE: '/settings/stages/templates/update/[id]',
	STAGE_TEMPLATE_UPDATE: (templateId: string): string =>
		getRouteWithLocale({route: `/settings/stages/templates/update/${templateId}`}),
	STAGE_BUILDER_UPDATE: ({templateId, stageId}: {templateId?: string; stageId: string}): string => {
		if (templateId) {
			return `/admin/stages-builder/templates/update/${stageId}/update/${templateId}`;
		}

		return `/admin/stages-builder/update/${stageId}`;
	},
	STAGE_BUILDER_CREATE: '/admin/stages-builder/create',
	STAGE_BUILDER_TEMPLATE_STAGE_CREATE: (templateId: string): string =>
		`/admin/stages-builder/templates/update/${templateId}/create`
};

export const SETTINGS_DYNAMIC_ROUTES = [
	'/settings/job-templates/edit-job-template/[jobTemplateId]',
	'/settings/offer-letters/edit-offer-letter/[offerLetterId]',
	'/settings/roles/update/[id]',
	ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_UPDATE,
	LOOKUPS_VALUES_ROUTES.LOOKUPS_DYNAMIC_ROUTE,
	VISA_MANAGEMENT_SETTINGS_ROUTES.UPDATE_VISA,
	JOB_VACANCY_REQUISITION_ROUTES.JOB_VACANCY_REQUISITION_APPROVERS,
	SETTINGS_SURVEY_BUILDER_ROUTES.LAYOUT_UPDATE,
	INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES.UPDATE,
	SETTINGS_SURVEY_BUILDER_ROUTES.UPDATE,
	INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES.UPDATE_INTERVIEW_EXTRA_FIELDS,
	SETTINGS_ROUTES.USER_ROLES_VIEW,
	HIRING_PROGRAM_ROUTES.UPDATE,
	INVIEWS_SETTINGS_ROUTES.EDIT_INVIEWS_TARGET_PROFILE,
	ASSESSMENT_BUILDER_ROUTES.UPDATE,
	OFFER_SETTINGS_ROUTES.OFFER_REQUISITION_TYPE,
	JOB_EXTRA_FIELDS_ROUTES.UPDATE_JOB_EXTRA_FIELDS,
	QUESTION_BUILDER_ROUTES.EDIT_QUESTION_BUILDER,
	EVALUATION_FORM_ROUTES.EVALUATION_FORM_LAYOUTS_UPDATE,
	OFFER_SETTINGS_ROUTES.ROUTING_DOCS_UPDATE,
	OFFER_SETTINGS_ROUTES.OFFER_LETTERS_UPDATE,
	JOB_TEMPLATES_ROUTES.JOB_TEMPLATES_UPDATE,
	BENEFITS_AND_DEDUCTIONS_ROUTES.UPDATE,
	EVALUATION_FORM_ROUTES.UPDATE,
	ORG_STRUCTURE_SETTINGS_ROUTES.ORG_STRUCTURE_UNITS_UPDATE,
	ORG_STRUCTURE_SETTINGS_ROUTES.ORG_STRUCTURE_UPDATE,
	SETTINGS_STAGES_ROUTES.STAGE_TEMPLATE_UPDATE_ROUTE
];
