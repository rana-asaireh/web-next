import {LookupsType, LookupsValues} from '../models/lookups.type';

export const SETTINGS_API_LINKS = {
	SETTINGS: '/settings',
	DICTIONARY_LANGUAGES: '/dictionary-languages/filter',
	NOTIFICATION_SETTINGS: '',
	ASSESSMENT_INVITATION: '',
	IP_INFO: '/ipinfo'
};

export const JOB_TEMPLATES_LINKS = {
	JOB_TEMPLATES_LIST: '/job-templates',
	CREATE_JOB_TEMPLATE: '',
	DELETE_JOB_TEMPLATE: (jobTemplateId: string): string => `${jobTemplateId}`,
	GET_JOB_TEMPLATE_DATA: (jobTemplateId: string): string => `${jobTemplateId}`,
	UPDATE_JOB_TEMPLATE: (jobTemplateId: string): string => `${jobTemplateId}`
};

export const OFFERS_SETTINGS_API_LINKS = {
	GET_OFFER_LETTERS: '',
	CREATE_OFFER_LETTER: '',
	GET_OFFER_LETTER: '',
	EDIT_OFFER_LETTER: '',
	DELETE_OFFER_LETTER: '',
	GET_OFFER_LETTERS_VARIABLES: '',
	GET_OFFER_REQUISITION: '/offer-requisitions',
	UPDATE_OFFER_REQUISITION: '/offer-requisitions'
};

export const DICTIONARY_LINKS = {
	GET_DICTIONARY_CATEGORIES: '/v1/dictionary/categories',
	GET_DICTIONARY_TRANSLATIONS: '/v1/dictionary',
	CREATE_DICTIONARY_TRANSLATIONS: '/v1/dictionary',
	EDIT_DICTIONARY_TRANSLATIONS: (dictionaryId: string): string => `/v1/dictionary/${dictionaryId}`,
	DELETE_DICTIONARY_TRANSLATIONS: (dictionaryId: string): string => `/v1/dictionary/${dictionaryId}`,
	GET_TRANSLATION_BY_LANG: '/v1/dictionary/translations',
	SYNC_TRANSLATION: '/v1/dictionary/sync'
};
export const BANNED_CANDIDATES_API = {
	GET_BANNED_CANDIDATES_LIST: '/banned-candidates',
	CREATE_BANNED_CANDIDATES_ITEM: '/banned-candidates',
	UPDATE_BANNED_CANDIDATES_ITEM: ({candidateId}: {candidateId?: string}): string =>
		`/banned-candidates/${candidateId}`,
	DELETE_BANNED_CANDIDATES_ITEM: ({candidateId}: {candidateId?: string}): string =>
		`/banned-candidates/${candidateId}`
};

export const ADMIN_ACCESS_REQUESTS_API = {
	ACCESS_REQUESTS_LIST: '/admin-access-requests',
	ACCESS_REQUESTS_ROLES: '/roles?sort=fixed',
	UPDATE_STATUS_ACCESS_REQUESTS: (requestId: string): string => `/admin-access-requests/${requestId}/status`
};
export const BASE_LOOKUPS_API_LINK = '/settings/lookups';

export const LOOKUP_LINKS = {
	COUNTRIES: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/countries?type=${lookupType}`,
	NATIONALITIES: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/countries?type=${lookupType}`,
	CITIES: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/cities?type=${lookupType}`,
	SECTORS: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/sectors?type=${lookupType}`,
	COMPANY_CLASSIFICATIONS: ({lookupType}: {lookupType?: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/company-classifications?type=${lookupType}`,
	COMPANY_TYPES: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/company-types?type=${lookupType}`,
	COMPANY_SIZES: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/company-sizes?type=${lookupType}`,
	FUNCTIONAL_AREAS: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/functional-areas?type=${lookupType}`,
	EDUCATIONAL_LEVELS: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/educational-levels?type=${lookupType}`,
	EXPERIENCE_LEVELS: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/experience-levels?type=${lookupType}`,
	SKILLS: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/skills?type=${lookupType}`,
	CERTIFICATES: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/certifications?type=${lookupType}`,
	GENDERS: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/genders?type=${lookupType}`,
	MARITAL_STATUS: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/marital-statuses?type=${lookupType}`,
	VISA_STATUS: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/visa-statuses?type=${lookupType}`,
	LANGUAGES: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/languages?type=${lookupType}`,
	VISA_STATUSES: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/visa-statuses?type=${lookupType}`,
	AGE_GROUP: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/age-groups?type=${lookupType}`,
	LOCATIONS: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/locations?type=${lookupType}`,
	BENEFITS: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/benefits?type=${lookupType}`,
	JOB_TYPES: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/job-types?type=${lookupType}`,
	CURRENCIES: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/currencies?type=${lookupType}`,
	TIME_ZONE: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/time-zone?type=${lookupType}`,
	COMPANIES: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/companies?type=${lookupType}`,
	REJECTION_REASONS: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/rejection-reasons?type=${lookupType}`,
	NOTICE_PERIODS: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/notice-periods?type=${lookupType}`,
	REFERRAL_RELATIONSHIP: ({lookupType = 'job_post'}: {lookupType: LookupsType}): string =>
		`${BASE_LOOKUPS_API_LINK}/referral-relationship?type=${lookupType}`
};

export const SETTINGS_LOOKUPS_API_LINKS = {
	GET_LOOKUPS: ({lookupType, lookupValue}: {lookupType: LookupsType; lookupValue: LookupsValues}): string =>
		`${BASE_LOOKUPS_API_LINK}/${lookupValue}?type=${lookupType}`,
	ADD_LOOKUP: ({lookupType, lookupValue}: {lookupType: LookupsType; lookupValue: LookupsValues}): string =>
		`/${lookupValue}?type=${lookupType}`,
	EDIT_LOOKUP: ({
		lookupType,
		lookupValue,
		id
	}: {
		lookupType: LookupsType;
		lookupValue: LookupsValues;
		id: string;
	}): string => `/${lookupValue}/${id}?type=${lookupType}`,
	DELETE_LOOKUP: ({
		lookupType,
		lookupValue,
		id,
		restore = false
	}: {
		lookupType: LookupsType;
		lookupValue: LookupsValues;
		id: string;
		restore?: boolean;
	}): string => `/${lookupValue}/${id}?type=${lookupType}&_restore=${restore}`
};

export const AUDIT_LOG_API_LINKS = {
	GET_AUDIT_LOGS: '/audit/general',
	GET_AUDIT_LOGS_SECURITY: '/audit/security',
	GET_AUDIT_LOG_BY_ID: (id: string): string => `/audit/${id}`,
	GET_AUDIT_MODULES: '/audit/modules'
};
export const REMINDERS_API_LINKS = {
	REMINDERS_LIST_API: '/sla-reminders?category=General&',
	REMINDERS_ACTIONS_API: '/sla-reminders/actions?page=1',
	REMINDERS_CREATE_API: '/sla-reminders',
	REMINDERS_UPDATE_API: ({id}: {id?: string}): string => `/sla-reminders/${id}`,
	REMINDERS_GET_BY_ID_API: ({reminderId}: {reminderId?: string}): string => `/sla-reminders/${reminderId}`,
	REMINDERS_DELETE_API: ({id}: {id: string}): string => `/sla-reminders/${id}`
};

export const ROLES_LINKS = {
	GET_ALL_ROLES: '/roles',
	GET_PERMISSIONS: '/permissions',
	CREATE_ROLE: '/roles',
	UPDATE_USER_ROLE: (id: string): string => `/roles/${id}`,
	GET_USER_ROLE: (id: string): string => `/roles/${id}`,
	DELETE_USER_ROLE: (roleId: string): string => `/roles/${roleId}?_restore=false`,
	RESTORE_USER_ROLE: (roleId: string): string => `/roles/${roleId}?_restore=true`
};

export const THEME_API_URLS = {
	UPDATE_THEME: '/theme-settings',
	UPDATE_WEBSITE_SOCIAL_MEDIA: '/website-settings/site-settings'
};

export const DYNAMIC_DOCUMENTS_API_LINKS = {
	DYNAMIC_DOCUMENTS_LIST: '/dynamic-documents',
	DYNAMIC_DOCUMENTS_DELETE: ({_id, deleted}: {_id: string; deleted: boolean}): string =>
		`/dynamic-documents/${_id}?_restore=${deleted}`,
	DYNAMIC_DOCUMENTS_VARIABLES: '/dynamic-documents/variables',
	DYNAMIC_DOCUMENTS_APPLICATION_STAGES_VARIABLES: '/application-stages/checklist/variables',
	DYNAMIC_DOCUMENTS_CREATE: '/dynamic-documents',
	DYNAMIC_DOCUMENTS_UPDATE: ({id}: {id?: string}): string => `/dynamic-documents/${id}`,
	DYNAMIC_DOCUMENTS_GET_BY_ID: ({id}: {id?: string}): string => `/dynamic-documents/${id}`
};

export const EVALUATION_FORM_API_LINKS = {
	GET_ALL: '/evaluation-forms',
	CREATE: '/evaluation-forms',
	GET_MAIN_CATEGORIES: '/evaluation-form-categories',
	GET_ACTIVE_LAYOUT: '/evaluation-form-layouts/active-layout',
	GET_BY_ID: (id: string): string => `/evaluation-forms/${id}`,
	UPDATE: (id: string): string => `/evaluation-forms/${id}`,
	DELETE: (id: string, restore = false): string => `/evaluation-forms/${id}?_restore=${restore}`,
	EVALUATION_FORM_LAYOUTS_LIST: '/evaluation-form-layouts',
	EVALUATION_FORM_LAYOUTS_DELETE: ({_id, deleted}: {_id: string; deleted: boolean}): string =>
		`/evaluation-form-layouts/${_id}?_restore=${deleted}`,
	EVALUATION_FORM_LAYOUTS_CREATE: '/evaluation-form-layouts',
	EVALUATION_FORM_LAYOUTS_UPDATE: ({id}: {id?: string}): string => `/evaluation-form-layouts/${id}`,
	EVALUATION_FORM_LAYOUTS_GET_BY_ID: ({id}: {id?: string}): string => `/evaluation-form-layouts/${id}`,
	GET_ALL_THEMES: '/evaluation-form-themes',
	SET_THEME_AS_ACTIVE: (themeId: string): string => `/evaluation-form-themes/${themeId}`
};

export const VISA_MANAGEMENT_LINKS = {
	GET_ALL_VISA_LIST: '/visa-management',
	CREATE_VISA: '/visa-management',
	GET_VISA: (visaId: string): string => `/visa-management/${visaId}`,
	UPDATE_VISA: (visaId: string): string => `/visa-management/${visaId}`,
	DELETE_VISA: (visaId: string): string => `/visa-management/${visaId}`,
	EXPORT_VISA: '/visa-management/export'
};

export const EXPORTABLE_FIELDS_API_LINKS = {
	GET_EXPORTABLE_FIELDS: '/exportable-fields',
	UPDATE_EXPORTABLE_FIELDS: '/exportable-fields'
};
export const FACE_TO_FACE_INTERVIEW_FIELDS_API_LINKS = {
	CREATE: '/extra-fields/face-to-face-interview',
	GET_ALL: '/extra-fields/face-to-face-interview',
	GET_BY_ID: (id: string): string => `/extra-fields/face-to-face-interview/${id}`,
	UPDATE: (id: string): string => `/extra-fields/face-to-face-interview/${id}`,
	DELETE: (id: string, restore = false): string => `/extra-fields/face-to-face-interview/${id}?_restore=${restore}`
};

export const INTERVIEW_EXTRA_FIELDS_API_LINKS = {
	CREATE: '/extra-fields/interview-form',
	GET_ALL: '/extra-fields/interview-form',
	GET_BY_ID: (id: string): string => `/extra-fields/interview-form/${id}`,
	UPDATE: (id: string): string => `/extra-fields/interview-form/${id}`,
	DELETE: (id: string, restore = false): string => `/extra-fields/interview-form/${id}?_restore=${restore}`
};
export const JOB_VACANCY_REQUISITION_API_LINKS = {
	JOB_VACANCY_REQUISITION_UPDATE: '/requisitions/job-vacancy',
	JOB_VACANCY_REQUISITION_CREATE: '/requisitions/job-vacancy',
	APPROVERS: '/admins'
};

export const INVIEWS_API_LINKS = {
	GET_INVIEWS_TARGET_PROFILES: '/target-profile',
	DELETE_INVIEWS_TARGET_PROFILE: ({targetProfileId}: {targetProfileId: string}): string =>
		`/target-profile/${targetProfileId}`,
	GET_TARGET_PROFILE_POST_DESCRIPTIONS: ({targetProfileType}: {targetProfileType: string}): string =>
		`/integrations/inviews/${targetProfileType}/post-description`,
	GET_TARGET_PROFILE_TYPES: '/target-profile/types',
	GET_TARGET_PROFILE_BY_ID: ({id}: {id: string}): string => `/target-profile/${id}`,
	CREATE_INVIEWS_TARGET_PROFILE: '/target-profile',
	UPDATE_INVIEWS_TARGET_PROFILE: ({id}: {id: string}): string => `/target-profile/${id}`
};
export const SORTING_CRITERIA_API_LINKS = {
	GET_SORTING_CRITERIA_API: '/scoring-criteria',
	GET_SELECTED_SORTING_CRITERIA_API: '/scoring-criteria/selected'
};

export const JOB_POST_EXTRA_FIELDS_API_LINKS = {
	CREATE: '/job-extra-fields',
	GET_ALL: '/job-extra-fields',
	GET_BY_ID: (id: string): string => `/job-extra-fields/${id}`,
	UPDATE: (id: string): string => `/job-extra-fields/${id}`,
	DELETE: (id: string, restore = false): string => `/job-extra-fields/${id}?_restore=${restore}`
};
export const SALARY_SCALE_API_LINKS = {
	GET_SALARY_SCALE_LEVELS: '/salary-scale-levels',
	GET_SALARY_SCALE_UNITS_BY_LEVEL: ({levelId}: {levelId: string}): string => `/salary-scale-levels/${levelId}/units`,
	GET_SALARY_SCALE_UNITS: '/salary-scale-units',
	DELETE_SALARY_SCALE_UNITS: (unitId: string, restore: boolean): string =>
		`/salary-scale-units/${unitId}?_restore=${restore}`,
	CREATE_SALARY_SCALE_UNITS: '/salary-scale-units',
	UPDATE_SALARY_SCALE_UNITS: (unitId: string): string => `/salary-scale-units/${unitId}`,
	BULK_SALARY_SCALE_TEMPLATE: '/salary-scale-units/bulk-salary-scale-template',
	IMPORT_BULK_SALARY_SCALE_TEMPLATE_FILE: '/salary-scale-units/bulk-salary-scale-import'
};
export const OFFER_API_LINKS = {
	ROUTING_DOCS_LIST: '/routing-docs?limit=12&sort=created_at:desc&',
	ROUTING_DOCS_GET_BY_ID: ({id}: {id?: string}): string => `/routing-docs/${id}`,
	ROUTING_DOCS_CREATE: '/routing-docs',
	ROUTING_DOCS_UPDATE: ({id}: {id?: string}): string => `/routing-docs/${id}`,
	DELETE_ROUTING_DOC: ({docId, deleted}: {docId: string; deleted?: boolean}): string =>
		`/routing-docs/${docId}?_restore=${deleted}`,
	ROUTING_DOCS_VARIABLES: '/application-stages/checklist/variables',
	ROUTING_DOCS_OFFER_LETTER_VARIABLES: ({type}: {type: string}): string => `/offer-letter-variables?type=${type}`,
	OFFER_LETTERS_SALARY_SCALE_LEVELS: '/salary-scale-levels',
	GET_SALARY_RANGES_LIST: '/salary-ranges',
	GET_SALARY_SCALE_LEVELS: '/salary-scale-levels',
	CREATE_SALARY_RANGE: '/salary-ranges',
	UPDATE_SALARY_RANGE: ({id}: {id: string}): string => `/salary-ranges/${id}`,
	DELETE_SALARY_RANGE: ({id}: {id?: string; isRestore: boolean}): string => `/salary-ranges/${id}`,
	CREATE_SALARY_POSITION: ({id}: {id?: string}): string => `/salary-ranges/${id}`,
	OFFER_LETTERS_LIST: '/offer-letters?limit=12&sort=created_at:desc&',
	OFFER_LETTERS_UPDATE: ({id}: {id?: string}): string => `/offer-letters/${id}`,
	OFFER_LETTERS_DELETE: ({docId, deleted}: {docId: string; deleted: boolean}): string =>
		`/offer-letters/${docId}?_restore=${deleted}`,
	OFFER_LETTERS_CREATE: `/offer-letters`,
	OFFER_LETTERS_VARIABLES: '/application-stages/checklist/variables',
	OFFER_LETTER_VARIABLES_TYPE: '/offer-letter-variables/?type=1',
	OFFER_LETTER_GET_BY_ID: ({id}: {id?: string}): string => `/offer-letters/${id}`
};

export const ASSESSMENT_BUILDER_API_LINKS = {
	GET_ALL: '/assessments',
	CREATE: '/assessments',
	GET_BY_ID: (id: string): string => `/assessments/${id}`,
	UPDATE: (id: string): string => `/assessments/${id}`,
	DELETE: (id: string, restore = false): string => `/assessments/${id}?_restore=${restore}`
};
export const QUESTION_BUILDER_API = {
	LIST: '/questionnaires',
	CREATE: '/questionnaires',
	GET_BY_ID: (id: string): string => `/questionnaires/${id}`,
	UPDATE: (id: string): string => `/questionnaires/${id}`,
	DELETE: (id: string, restore: boolean): string => `/questionnaires/${id}?_restore=${restore}`
};

export const SURVEY_BUILDER_API_LINKS = {
	GET_ALL_SURVEYS: '/survey',
	CREATE_SURVEY: '/survey',
	GET_SURVEY_CATEGORIES: '/evaluation-form-categories',
	GET_ACTIVE_LAYOUT: '/survey-layout/active-layout',
	GET_SURVEY_BY_ID: (id: string): string => `/survey/${id}`,
	UPDATE_SURVEY: (id: string): string => `/survey/${id}`,
	DELETE_SURVEY: (id: string, restore = false): string => `/survey/${id}?_restore=${restore}`,
	GET_ALL_LAYOUTS: '/survey-layout',
	GET_LAYOUT_BY_ID: (id: string): string => `/survey-layout/${id}`,
	CREATE_LAYOUT: '/survey-layout',
	UPDATE_LAYOUT: (id: string): string => `/survey-layout/${id}`,
	DELETE_LAYOUT: (id: string, restore = false): string => `/survey-layout/${id}?_restore=${restore}`,
	GET_ALL_THEMES: '/survey-theme',
	GET_ACTIVE_THEME: '/survey-theme/active',
	SET_THEME_AS_ACTIVE: (themeId: string): string => `/survey-theme/${themeId}`
};

export const ORG_STRUCTURE_API_LINKS = {
	GET_ORG_STRUCTURE: '/org-structures',
	GET_ORG_STRUCTURE_BY_ID: (id: string): string => `/org-structures/${id}`,
	DELETE_ORG_STRUCTURE: ({id, restore = false}: {id: string; restore?: boolean}): string =>
		`/org-structures/${id}?_restore=${restore}`,
	CREATE_ORG_STRUCTURE: '/org-structures',
	UPDATE_ORG_STRUCTURE: (id: string): string => `/org-structures/${id}`,
	PATCH_ORG_STRUCTURE: (id: string): string => `/org-structures/${id}`,
	DOWNLOAD_ORG_STRUCTURE_TEMPLATE: '/org-structures/bulk-org-structure-template',
	BULK_ORG_STRUCTURE_IMPORT: '/org-structures/bulk-org-structure-import',
	GET_UNITS: (id: string): string => `/org-structures/${id}/units`,
	GET_CHILDREN: (id: string): string => `/org-structure-units/${id}/children`,
	GET_UNITS_BY_LEVEL: (levelId: string): string => `/org-structure-units/level/${levelId}`,
	GET_UNIT_PARENTS: (levelId: string): string => `/org-structure-units/unit-parents/${levelId}`,
	CREATE_UNIT: '/org-structure-units',
	UPDATE_UNIT: ({unitId}: {unitId: string}): string => `/org-structure-units/${unitId}`,
	DELETE_UNIT: ({unitId, restore = false}: {unitId: string; restore?: boolean}): string =>
		`/org-structure-units/${unitId}?_restore=${restore}`,
	GET_ORG_APPROVERS: '/admins?limit=4000&status=active'
};

export const HIRING_PROGRAM_API_LINKS = {
	GET_ALL: '/hiring-programs',
	CREATE: '/hiring-programs',
	GET_BY_ID: (id: string): string => `/hiring-programs/${id}`,
	UPDATE: (id: string): string => `/hiring-programs/${id}`,
	DELETE: (id: string, restore: boolean): string => `/hiring-programs/${id}?_restore=${restore}`
};

export const JOBSEEKER_FORM_FIELDS_API_LINKS = {
	GET_ALL: '/job-seeker-form-fields?page=1&limit=1000&with_upload=true&with_hidden=false&status=active'
};

export const CUSTOM_DROPDOWN_API = {
	GET_LIST: (type: string): string => `/drop-downs?q=${type}`
};

export const STAGES_APIS = {
	GET_ALL_STAGES: '/application-stages',
	REORDER_STAGE: (id: string, order: number): string => `/application-stages/${id}/reorder/${order}`,
	DELETE_STAGE: (id: string): string => `/application-stages/${id}`,
	GET_ALL_TEMPLATES: '/stage-templates',
	GET_TEMPLATE_BY_ID: (id: string): string => `/stage-templates/${id}`,
	CREATE_TEMPLATE: '/stage-templates',
	COPY_TEMPLATE: '/stage-templates/copy-stage-template',
	UPDATE_TEMPLATE: (id: string): string => `/stage-templates/${id}`,
	DELETE_TEMPLATE: (id: string, restore?: boolean): string =>
		`/stage-templates/${id}${restore ? '?_restore=' + restore : ''}`
};

export const BENEFITS_AND_DEDUCTIONS_API_LINKS = {
	GET_ALL: '/v2/job-benefits?sort=created_at:-1',
	CREATE: '/v2/job-benefits',
	COPY: (id: string): string => `/job-benefits/${id}/copy`,
	GET_BY_ID: (id: string): string => `/v2/job-benefits/${id}`,
	UPDATE: (id: string): string => `/v2/job-benefits/${id}`,
	DELETE: (id: string, restore = false): string => `/job-benefits/${id}?_restore=${restore}`
};

export const ALERT_TEMPLATES_API_LINKS = {
	EMAIL_TEMPLATES: '/email-templates/?pre_defined=true',
	CUSTOM_TEMPLATES: '/email-templates/?pre_defined=false',
	RESET_ALL_EMAIL_TEMPLATES: '/email-templates/reset-all-email-template',
	CREATE_TEMPLATE: '/email-templates',
	UPDATE_EMAIL_TEMPLATE: (templateId: string): string => `/email-templates/${templateId}`,
	UPDATE_SMS_TEMPLATE: (templateId: string): string => `/email-templates/${templateId}/sms`,
	UPDATE_NOTIFICATION_TEMPLATE: (templateId: string): string => `/email-templates/${templateId}/notification`,
	DELETE_RESTORE_TEMPLATE: ({templateId, restore}: {templateId: string; restore: boolean}): string =>
		`/email-templates/${templateId}?_restore=${restore}`,
	STAGE_ACTIONS: '/application-stages/actions',
	CHECKLIST_VARIABLES: '/application-stages/checklist/variables',
	EMAIL_TEMPLATE_VARIABLES: '/email-templates/variables'
};

export const PAYMENT_GATEWAY_API_LINKS = {
	GET_MOYASAR_SETTINGS: '/integrations/moyasar/settings',
	UPDATE_MOYASAR_SETTINGS: '/integrations/moyasar/settings'
};
