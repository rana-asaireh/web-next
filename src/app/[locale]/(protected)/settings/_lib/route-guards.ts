import {isAllowedToAccessAdminDictionary} from '@settings/(main-layout-with-side-navigation)/dictionary/_guards/guard';
import {
	EXPORTABLE_FIELDS_ROUTES,
	ADMIN_SETTINGS_ROUTES,
	INVIEWS_SETTINGS_ROUTES,
	SETTINGS_ROUTES,
	THEME_SETTINGS_ROUTES,
	VISA_MANAGEMENT_SETTINGS_ROUTES,
	USERS_SETTINGS_ROUTES,
	INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES,
	INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES,
	JOB_VACANCY_REQUISITION_ROUTES,
	SETTINGS_SURVEY_BUILDER_ROUTES,
	HIRING_PROGRAM_ROUTES,
	ASSESSMENT_BUILDER_ROUTES,
	OFFER_SETTINGS_ROUTES,
	QUESTION_BUILDER_ROUTES,
	JOB_EXTRA_FIELDS_ROUTES,
	EVALUATION_FORM_ROUTES,
	ORG_STRUCTURE_SETTINGS_ROUTES,
	SETTINGS_EVALUATION_FORM_ROUTES,
	BENEFITS_AND_DEDUCTIONS_ROUTES,
	PAYMENT_GATEWAY_ROUTES
} from '@settings/_lib/constants/routes.constants';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {isAllowedToAccessReminders} from '@settings/(main-layout-with-side-navigation)/reminders/_guards/guard';
import {isAllowedToAccessDynamicDocumentsList} from '@settings/(main-layout-with-side-navigation)/dynamic-documents/list/_guards/gaurd';
import {isAllowedToAccessCreateDynamicDocument} from '@settings/(main-layout-with-side-navigation)/dynamic-documents/create/_guards/gaurd';
import {isAllowedToAccessVisaManagementList} from '@settings/(main-layout-with-side-navigation)/visa-management/_guards/guard';
import {isAllowedToAccessVisaManagementCreate} from '@settings/(main-layout-with-side-navigation)/visa-management/create/_guards/guard';
import {isAllowedToAccessVisaManagementUpdate} from '@settings/(main-layout-with-side-navigation)/visa-management/update/[id]/_guards/guard';
import {isAllowedToAccessUpdateDynamicDocument} from '@settings/(main-layout-with-side-navigation)/dynamic-documents/update/_guards/gaurd';
import {isAllowedToAccessEvaluationFormLayoutsList} from '@settings/(main-layout-with-side-navigation)/evaluation-form/layout/list/_guards/guard';
import {isAllowedToAccessCreateEvaluationFormLayout} from '@settings/(main-layout-with-side-navigation)/evaluation-form/layout/create/_guards/guard';
import {isAllowedToAccessUpdateEvaluationFormLayout} from '@settings/(main-layout-with-side-navigation)/evaluation-form/layout/update/_guards/guard';
import {isAllowedToAccessRoles} from '@settings/(main-layout-with-side-navigation)/roles/_guards/guard';
import {isAllowedToAccessCreateRolePage} from '@settings/(main-layout-with-side-navigation)/roles/create/_guards/guard';
import {isAllowedToAccessUpdateRolePage} from '@settings/(main-layout-with-side-navigation)/roles/update/[id]/_guards/guard';
import {isAllowedToAccessWebsiteSocialMediaSettings} from '@settings/(main-layout-with-side-navigation)/branding-theme/website-social-media/_guards/guard';
import {isAllowedToAccessQuestionBuilderList} from '@settings/(main-layout-with-side-navigation)/question-builder/_guard/guard';
import {isAllowedToAccessUpdateQuestionBuilder} from '@settings/(main-layout-with-side-navigation)/question-builder/update/[id]/_guard/guard';
import {isAllowedToAccessCreateQuestionBuilder} from '@settings/(main-layout-with-side-navigation)/question-builder/create/_guard/guard';
import {isAllowedToAccessBannedCandidates} from '@settings/(main-layout-with-side-navigation)/banned-candidates/_guards/guard';
import {LOOKUPS_VALUES_ROUTES} from './constants/lookups.routes.contstants';
import {isAllowedToAccessLookupsSettings} from '@settings/(main-layout-with-side-navigation)/lookups/[lookupType]/_guards/guard';
import {isAllowedToAccessAdminAccessRequests} from '@settings/(main-layout-with-side-navigation)/access-requests/_guards/gaurd';
import {isAllowedToAccessAdminAuditLogListPage} from '@settings/(base-layout)/audit-log/_guards/guard';
import {isAllowedToAccessSecurityAuditLogListPage} from '@settings/(base-layout)/audit-log/security/_guards/guard';
import {isAllowedToAccessExportableFieldsSettings} from '@settings/(main-layout-with-side-navigation)/exportable-fields/_guards/guard';
import {isAllowedToAccessUsersGroupSettings} from '@settings/(main-layout-with-side-navigation)/users/users-group/_guards/guard';
import {isAllowedToAccessThemeSettings} from '@settings/(main-layout-with-side-navigation)/branding-theme/logo-and-theme/_guards/guard';
import {isAllowedToAccessInviewsTargetProfiles} from '@settings/(main-layout-with-side-navigation)/inviews/_guards/guard';
import {isAllowedToAccessInviewsAddTargetProfiles} from '@settings/(main-layout-with-side-navigation)/inviews/add/_guards/guard';
import {isAllowedToAccessInviewsEditTargetProfiles} from '@settings/(main-layout-with-side-navigation)/inviews/edit/[targetProfileId]/_guards/guard';
import {isAllowedToAccessAssessmentBuilderUpdate} from '@settings/(main-layout-with-side-navigation)/assessment-builder/update/[id]/_guard/guard';
import {isAllowedToAccessAssessmentBuilderCreate} from '@settings/(main-layout-with-side-navigation)/assessment-builder/create/_guard/guard';
import {isAllowedToAccessAssessmentBuilderList} from '@settings/(main-layout-with-side-navigation)/assessment-builder/_guard/guard';
import {isAllowedToAccessOfferRequisition} from '@settings/(main-layout-with-side-navigation)/offer-settings/offer-requisition/_guards/guard';
import {isAllowedToAccessFaceToFaceInterviewList} from '@settings/(main-layout-with-side-navigation)/interview-settings/face-to-face-interview/_guard/guard';
import {isAllowedToAccessFaceToFaceInterviewUpdate} from '@settings/(main-layout-with-side-navigation)/interview-settings/face-to-face-interview/update/[id]/_guard/guard';
import {isAllowedToAccessFaceToFaceInterviewCreate} from '@settings/(main-layout-with-side-navigation)/interview-settings/face-to-face-interview/create/_guard/guard';
import {isAllowedToAccessInterviewSettingsListCustomizingFields} from '../(main-layout-with-side-navigation)/interview-settings/customizing-interview-fields/_guard/guard';
import {isAllowedToAccessInterviewSettingsUpdateCustomizingField} from '../(main-layout-with-side-navigation)/interview-settings/customizing-interview-fields/update/[id]/_guard/guard';
import {isAllowedToAccessInterviewSettingsCreateCustomizingField} from '../(main-layout-with-side-navigation)/interview-settings/customizing-interview-fields/create/_guard/guard';
import {isAllowedToAccessJobVacancyRequisition} from '@settings/(main-layout-with-side-navigation)/job-vacancy-requisition/_guard/guard';
import {isAllowedToAccessViewRolePage} from '@settings/(main-layout-with-side-navigation)/roles/view/_guards/guard';
import {isAllowedToAccessSortingCriteria} from '@settings/(main-layout-with-side-navigation)/sorting-criteria/_guards/guard';
import {isAllowedToAccessJobPostExtraFields} from '@settings/(main-layout-with-side-navigation)/job-post-extra-fields/_guard/guard';
import {isAllowedToAccessCreateJobExtraFields} from '@settings/(main-layout-with-side-navigation)/job-post-extra-fields/create/_guard/guard';
import {isAllowedToAccessUpdateJobExtraFields} from '@settings/(main-layout-with-side-navigation)/job-post-extra-fields/update/[id]/_guard/guard';
import {isAllowedToAccessSalaryRange} from '@settings/(main-layout-with-side-navigation)/offer-settings/salary-scale/salary-range/_guards/guard';
import {isAllowedToAccessOfferLetterList} from '@settings/(main-layout-with-side-navigation)/offer-settings/offer-letter/_guards/guard';
import {isAllowedToAccessOfferLetterCreate} from '@settings/(main-layout-with-side-navigation)/offer-settings/offer-letter/create/_guards/guard';
import {isAllowedToAccessOfferLetterUpdate} from '@settings/(main-layout-with-side-navigation)/offer-settings/offer-letter/update/_guards/guard';
import {isAllowedToAccessSalaryScaleStructure} from '@settings/(main-layout-with-side-navigation)/offer-settings/salary-scale/structure/_guards/guard';
import {isAllowedToAccessSalaryScaleUnits} from '@settings/(main-layout-with-side-navigation)/offer-settings/salary-scale/units/_guards/guard';
import {isAllowedToAccessRoutingDocsList} from '@settings/(main-layout-with-side-navigation)/offer-settings/routing-docs/_guards/guard';
import {isAllowedToAccessRoutingDocsCreate} from '@settings/(main-layout-with-side-navigation)/offer-settings/routing-docs/create/_guards/guard';
import {isAllowedToAccessRoutingDocsUpdate} from '@settings/(main-layout-with-side-navigation)/offer-settings/routing-docs/update/_guards/guard';
import {isAllowedToAccessAdminUserList} from '@settings/(main-layout-with-side-navigation)/users/list/_guards/guard';
import {isAllowedToAccessSurveyBuilderList} from '@settings/(main-layout-with-side-navigation)/survey-builder/list/_guards/guard';
import {isAllowedToAccessSurveyBuilderCreate} from '@settings/(main-layout-with-side-navigation)/survey-builder/list/create/_guards/guard';
import {isAllowedToAccessSurveyBuilderUpdate} from '@settings/(main-layout-with-side-navigation)/survey-builder/list/update/[id]/_guards/guard';
import {isAllowedToAccessGrantedUsersSettingsPage} from '@settings/(main-layout-with-side-navigation)/users/granted-users/_guards/guard';
import {isAllowedToAccessSurveyBuilderThemeList} from '@settings/(main-layout-with-side-navigation)/survey-builder/theme/_guards/guard';
import {isAllowedToAccessSurveyBuilderLayoutList} from '@settings/(main-layout-with-side-navigation)/survey-builder/layout/_guards/guard';
import {isAllowedToAccessSurveyBuilderLayoutCreate} from '@settings/(main-layout-with-side-navigation)/survey-builder/layout/create/_guards/guard';
import {isAllowedToAccessSurveyBuilderLayoutUpdate} from '@settings/(main-layout-with-side-navigation)/survey-builder/layout/update/[id]/_guards/guard';
import {isAllowedToAccessOrganizationStructureSettings} from '@settings/(main-layout-with-side-navigation)/org-structure/_guards/guard';
import {isAllowedToAccessHiringProgram} from '../(main-layout-with-side-navigation)/hiring-program/_guards/guard';
import {isAllowedToAccessHiringProgramCreate} from '../(main-layout-with-side-navigation)/hiring-program/create/_guards/guard';
import {isAllowedToAccessHiringProgramUpdate} from '../(main-layout-with-side-navigation)/hiring-program/update/[id]/_guards/guard';
import {isAllowedToAccessCreateOrganizationStructure} from '@settings/(main-layout-with-side-navigation)/org-structure/create/_guards/guard';
import {isAllowedToAccessEvaluationFormThemeList} from '../(main-layout-with-side-navigation)/evaluation-form/theme/_guards/guard';
import {isAllowedToAccessStageTemplatesList} from '@settings/(main-layout-with-side-navigation)/stages/templates/_guards/guard';
import {isAllowedToAccessStageTemplateUpdatePage} from '@settings/(main-layout-with-side-navigation)/stages/templates/update/[id]/_guards/guard';
import {isAllowedToAccessStagesList} from '@settings/(main-layout-with-side-navigation)/stages/_guards/guard';
import {SETTINGS_STAGES_ROUTES} from '@settings/_lib/constants/routes.constants';
import {isAllowedToAccessEvaluationFormList} from '../(main-layout-with-side-navigation)/evaluation-form/list/_guards/guard';
import {isAllowedToAccessEvaluationFormUpdate} from '../(main-layout-with-side-navigation)/evaluation-form/list/update/[id]/_guards/guard';
import {isAllowedToAccessEvaluationFormCreate} from '../(main-layout-with-side-navigation)/evaluation-form/list/create/_guards/guard';
import {isAllowedToAccessOrganizationUnitsUpdate} from '@settings/(main-layout-with-side-navigation)/org-structure/units/[id]/_guards/guard';
import {isAllowedToAccessUpdateOrganizationStructure} from '@settings/(main-layout-with-side-navigation)/org-structure/update/[orgId]/_guards/guard';
import {appendScreenVisibilityCheckToGuards} from '@auth/_lib/utils/guard-utils';
import {SCREEN_KEYS} from '@system-admin/_lib/constants/screen-visibility';
import {COMPANIES_ROUTES} from '@company/_lib/constants/routes.constants';
import {isAllowedToAccessCompaniesList} from '@settings/(main-layout-with-side-navigation)/companies/_guards/guards';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from './models/website-settings.interface';
import {isAllowedToAccessBenefitsAndDeductionsListPage} from '@settings/(main-layout-with-side-navigation)/offer-settings/salary-scale/benefits/_guards/guard';
import {isAllowedToAccessBenefitsAndDeductionsCreatePage} from '@settings/(main-layout-with-side-navigation)/offer-settings/salary-scale/benefits/create/_guards/guard';
import {isAllowedToAccessBenefitsAndDeductionsUpdatePage} from '@settings/(main-layout-with-side-navigation)/offer-settings/salary-scale/benefits/update/[id]/_guards/guard';
import {isAllowedToAccessAlertTemplates} from '@settings/(base-layout)/alert-templates/_guards/guard';
import {ALERT_TEMPLATES_ROUTES} from './constants/alert-templates.constant';
import {isAllowedToAccessJobTemplatePage} from '@settings/(main-layout-with-side-navigation)/job-templates/_guard/guard';
import {JOB_TEMPLATES_ROUTES} from '@jobs/_lib/constants/routes.constants';
import {isAllowedToAccessJobTemplatesCreate} from '@settings/(main-layout-with-side-navigation)/job-templates/create/_guards/guard';
import {isAllowedToAccessJobTemplatesUpdate} from '@settings/(main-layout-with-side-navigation)/job-templates/update/[id]/_guards/guard';
import {isAllowedToAccessPaymentGatewayMoyasar} from '@settings/(main-layout-with-side-navigation)/payment-gateway/moyasar/_guards/guard';

export const SETTINGS_GUARDS: IGuards = appendScreenVisibilityCheckToGuards({
	guards: {
		[SETTINGS_ROUTES.DICTIONARY_SETTINGS]: (user: IUserFullData) => isAllowedToAccessAdminDictionary({user}),
		[ADMIN_SETTINGS_ROUTES.ACCESS_REQUESTS]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
			isAllowedToAccessAdminAccessRequests({user, websiteSettings}),
		[SETTINGS_ROUTES.AUDIT_LOG_SETTINGS]: (user: IUserFullData) => isAllowedToAccessAdminAuditLogListPage({user}),
		[ADMIN_SETTINGS_ROUTES.REMINDERS]: (user: IUserFullData) => isAllowedToAccessReminders({user}),
		[SETTINGS_ROUTES.USER_ROLES]: (user: IUserFullData) => isAllowedToAccessRoles({user}),
		[SETTINGS_ROUTES.USER_ROLES_CREATE]: (user: IUserFullData) => isAllowedToAccessCreateRolePage({user}),
		[SETTINGS_ROUTES.USER_ROLES_UPDATE]: (user: IUserFullData) => isAllowedToAccessUpdateRolePage({user}),
		[SETTINGS_ROUTES.USER_ROLES_VIEW]: (user: IUserFullData) => isAllowedToAccessViewRolePage({user}),
		[THEME_SETTINGS_ROUTES.LOGO_AND_THEME]: (user: IUserFullData) => isAllowedToAccessThemeSettings({user}),
		[THEME_SETTINGS_ROUTES.WEBSITE_SOCIAL_MEDIA]: (user: IUserFullData) =>
			isAllowedToAccessWebsiteSocialMediaSettings({user}),
		[ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_LIST]: (user: IUserFullData) =>
			isAllowedToAccessDynamicDocumentsList({user}),
		[ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_CREATE]: (user: IUserFullData) =>
			isAllowedToAccessCreateDynamicDocument({user}),
		[ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_UPDATE]: (user: IUserFullData) =>
			isAllowedToAccessUpdateDynamicDocument({user}),
		[EVALUATION_FORM_ROUTES.LAYOUT]: (user: IUserFullData) => isAllowedToAccessEvaluationFormLayoutsList({user}),
		[EVALUATION_FORM_ROUTES.EVALUATION_FORM_LAYOUTS_CREATE]: (user: IUserFullData) =>
			isAllowedToAccessCreateEvaluationFormLayout({user}),
		[EVALUATION_FORM_ROUTES.EVALUATION_FORM_LAYOUTS_UPDATE]: (user: IUserFullData) =>
			isAllowedToAccessUpdateEvaluationFormLayout({user}),
		[SETTINGS_ROUTES.QUESTION_BUILDER]: (user: IUserFullData) => isAllowedToAccessCreateQuestionBuilder({user}),
		[ADMIN_SETTINGS_ROUTES.BANNED_CANDIDATES]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
			isAllowedToAccessBannedCandidates({user, websiteSettings}),
		[LOOKUPS_VALUES_ROUTES.LOOKUPS_DYNAMIC_ROUTE]: (user: IUserFullData) =>
			isAllowedToAccessLookupsSettings({user}),
		[VISA_MANAGEMENT_SETTINGS_ROUTES.VISA_MANAGEMENT]: (user: IUserFullData) =>
			isAllowedToAccessVisaManagementList({user}),
		[VISA_MANAGEMENT_SETTINGS_ROUTES.CREATE_VISA]: (user: IUserFullData) =>
			isAllowedToAccessVisaManagementCreate({user}),
		[VISA_MANAGEMENT_SETTINGS_ROUTES.UPDATE_VISA]: (user: IUserFullData) =>
			isAllowedToAccessVisaManagementUpdate({user}),
		[USERS_SETTINGS_ROUTES.USERS_LIST]: (user: IUserFullData) => isAllowedToAccessAdminUserList({user}),
		[USERS_SETTINGS_ROUTES.USERS_GROUP]: (user: IUserFullData) => isAllowedToAccessUsersGroupSettings({user}),
		[SETTINGS_ROUTES.AUDIT_LOG_SECURITY_SETTINGS]: (user: IUserFullData) =>
			isAllowedToAccessSecurityAuditLogListPage({user}),
		[EXPORTABLE_FIELDS_ROUTES.JOB_POST]: (user: IUserFullData) => isAllowedToAccessExportableFieldsSettings({user}),
		[EXPORTABLE_FIELDS_ROUTES.JOB_APPLICATION]: (user: IUserFullData) =>
			isAllowedToAccessExportableFieldsSettings({user}),
		[INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES.LIST]: (user: IUserFullData) =>
			isAllowedToAccessFaceToFaceInterviewList({user}),
		[INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES.CREATE]: (user: IUserFullData) =>
			isAllowedToAccessFaceToFaceInterviewCreate({user}),
		[INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES.UPDATE]: (user: IUserFullData) =>
			isAllowedToAccessFaceToFaceInterviewUpdate({user}),
		[INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES.UPDATE_INTERVIEW_EXTRA_FIELDS]: (user: IUserFullData) =>
			isAllowedToAccessInterviewSettingsUpdateCustomizingField({user}),
		[INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES.LIST_INTERVIEW_EXTRA_FIELDS]: (user: IUserFullData) =>
			isAllowedToAccessInterviewSettingsListCustomizingFields({user}),
		[INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES.CREATE_INTERVIEW_EXTRA_FIELDS]: (user: IUserFullData) =>
			isAllowedToAccessInterviewSettingsCreateCustomizingField({user}),
		[JOB_VACANCY_REQUISITION_ROUTES.JOB_VACANCY_REQUISITION]: (
			user: IUserFullData,
			websiteSettings?: IWebsiteSettings
		) => isAllowedToAccessJobVacancyRequisition({user, websiteSettings}),
		[JOB_VACANCY_REQUISITION_ROUTES.JOB_VACANCY_REQUISITION_APPROVERS]: (
			user: IUserFullData,
			websiteSettings?: IWebsiteSettings
		) => isAllowedToAccessJobVacancyRequisition({user, websiteSettings}),
		[INVIEWS_SETTINGS_ROUTES.INVIEWS_LIST]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
			isAllowedToAccessInviewsTargetProfiles({user, websiteSettings}),
		[INVIEWS_SETTINGS_ROUTES.ADD_INVIEWS_TARGET_PROFILE]: (user: IUserFullData) =>
			isAllowedToAccessInviewsAddTargetProfiles({user}),
		[INVIEWS_SETTINGS_ROUTES.EDIT_INVIEWS_TARGET_PROFILE]: (user: IUserFullData) =>
			isAllowedToAccessInviewsEditTargetProfiles({user}),
		[USERS_SETTINGS_ROUTES.GRANTED_USERS]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
			isAllowedToAccessGrantedUsersSettingsPage({user, websiteSettings}),
		[ADMIN_SETTINGS_ROUTES.SORTING_CRITERIA]: (user: IUserFullData) => isAllowedToAccessSortingCriteria({user}),
		[SETTINGS_ROUTES.USER_ROLES_VIEW]: (user: IUserFullData) => isAllowedToAccessViewRolePage({user}),
		[ADMIN_SETTINGS_ROUTES.SORTING_CRITERIA]: (user: IUserFullData) => isAllowedToAccessSortingCriteria({user}),
		[ASSESSMENT_BUILDER_ROUTES.LIST]: (user: IUserFullData) => isAllowedToAccessAssessmentBuilderList({user}),
		[ASSESSMENT_BUILDER_ROUTES.UPDATE]: (user: IUserFullData) => isAllowedToAccessAssessmentBuilderUpdate({user}),
		[ASSESSMENT_BUILDER_ROUTES.CREATE]: (user: IUserFullData) => isAllowedToAccessAssessmentBuilderCreate({user}),
		[OFFER_SETTINGS_ROUTES.OFFER_REQUISITION]: (user: IUserFullData) => isAllowedToAccessOfferRequisition({user}),
		[OFFER_SETTINGS_ROUTES.OFFER_REQUISITION_TYPE]: (user: IUserFullData) =>
			isAllowedToAccessOfferRequisition({user}),
		[QUESTION_BUILDER_ROUTES.CREATE_QUESTION_BUILDER]: (user: IUserFullData) =>
			isAllowedToAccessCreateQuestionBuilder({user}),
		[QUESTION_BUILDER_ROUTES.EDIT_QUESTION_BUILDER]: (user: IUserFullData) =>
			isAllowedToAccessUpdateQuestionBuilder({user}),
		[QUESTION_BUILDER_ROUTES.QUESTION_BUILDER_LIST]: (user: IUserFullData) =>
			isAllowedToAccessQuestionBuilderList({user}),
		[JOB_EXTRA_FIELDS_ROUTES.LIST_JOB_EXTRA_FIELDS]: (user: IUserFullData) =>
			isAllowedToAccessJobPostExtraFields({user}),
		[JOB_EXTRA_FIELDS_ROUTES.CREATE_JOB_EXTRA_FIELDS]: (user: IUserFullData) =>
			isAllowedToAccessCreateJobExtraFields({user}),
		[JOB_EXTRA_FIELDS_ROUTES.UPDATE_JOB_EXTRA_FIELDS]: (user: IUserFullData) =>
			isAllowedToAccessUpdateJobExtraFields({user}),
		[SETTINGS_SURVEY_BUILDER_ROUTES.LIST]: (user: IUserFullData) => isAllowedToAccessSurveyBuilderList({user}),
		[SETTINGS_SURVEY_BUILDER_ROUTES.CREATE]: (user: IUserFullData) => isAllowedToAccessSurveyBuilderCreate({user}),
		[SETTINGS_SURVEY_BUILDER_ROUTES.UPDATE]: (user: IUserFullData) => isAllowedToAccessSurveyBuilderUpdate({user}),
		[OFFER_SETTINGS_ROUTES.ROUTING_DOCS_LIST]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
			isAllowedToAccessRoutingDocsList({user, websiteSettings}),
		[OFFER_SETTINGS_ROUTES.ROUTING_DOCS_CREATE]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
			isAllowedToAccessRoutingDocsCreate({user, websiteSettings}),
		[OFFER_SETTINGS_ROUTES.ROUTING_DOCS_UPDATE]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
			isAllowedToAccessRoutingDocsUpdate({user, websiteSettings}),
		[HIRING_PROGRAM_ROUTES.LIST]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
			isAllowedToAccessHiringProgram({user, websiteSettings}),
		[HIRING_PROGRAM_ROUTES.CREATE]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
			isAllowedToAccessHiringProgramCreate({user, websiteSettings}),
		[HIRING_PROGRAM_ROUTES.UPDATE]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
			isAllowedToAccessHiringProgramUpdate({user, websiteSettings}),
		[ORG_STRUCTURE_SETTINGS_ROUTES.ORG_STRUCTURE]: (user: IUserFullData) =>
			isAllowedToAccessOrganizationStructureSettings({user}),
		[OFFER_SETTINGS_ROUTES.SALARY_RANGE]: (user: IUserFullData) => isAllowedToAccessSalaryRange({user}),
		[OFFER_SETTINGS_ROUTES.OFFER_LETTERS_LIST]: (user: IUserFullData) => isAllowedToAccessOfferLetterList({user}),
		[OFFER_SETTINGS_ROUTES.OFFER_LETTERS_CREATE]: (user: IUserFullData) =>
			isAllowedToAccessOfferLetterCreate({user}),
		[OFFER_SETTINGS_ROUTES.OFFER_LETTERS_UPDATE]: (user: IUserFullData) =>
			isAllowedToAccessOfferLetterUpdate({user}),
		[SETTINGS_SURVEY_BUILDER_ROUTES.LAYOUT_LIST]: (user: IUserFullData) =>
			isAllowedToAccessSurveyBuilderLayoutList({user}),
		[SETTINGS_SURVEY_BUILDER_ROUTES.LAYOUT_CREATE]: (user: IUserFullData) =>
			isAllowedToAccessSurveyBuilderLayoutCreate({user}),
		[SETTINGS_SURVEY_BUILDER_ROUTES.LAYOUT_UPDATE]: (user: IUserFullData) =>
			isAllowedToAccessSurveyBuilderLayoutUpdate({user}),
		[ORG_STRUCTURE_SETTINGS_ROUTES.CREATE_ORG_STRUCTURE]: (user: IUserFullData) =>
			isAllowedToAccessCreateOrganizationStructure({user}),
		[SETTINGS_SURVEY_BUILDER_ROUTES.THEME_LIST]: (user: IUserFullData) =>
			isAllowedToAccessSurveyBuilderThemeList({user}),
		[SETTINGS_EVALUATION_FORM_ROUTES.LIST_THEMES]: (user: IUserFullData) =>
			isAllowedToAccessEvaluationFormThemeList({user}),
		[OFFER_SETTINGS_ROUTES.SALARY_SCALE_STRUCTURE]: (user: IUserFullData) =>
			isAllowedToAccessSalaryScaleStructure({user}),
		[OFFER_SETTINGS_ROUTES.SALARY_SCALE_UNITS]: (user: IUserFullData) => isAllowedToAccessSalaryScaleUnits({user}),
		[SETTINGS_STAGES_ROUTES.STAGE_TEMPLATES_LIST]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
			isAllowedToAccessStageTemplatesList({user, websiteSettings}),
		[COMPANIES_ROUTES.COMPANIES_LIST]: (user, websiteSettings) =>
			isAllowedToAccessCompaniesList({user, websiteSettings}),
		[EVALUATION_FORM_ROUTES.LIST]: (user: IUserFullData) => isAllowedToAccessEvaluationFormList({user}),
		[EVALUATION_FORM_ROUTES.CREATE]: (user: IUserFullData) => isAllowedToAccessEvaluationFormCreate({user}),
		[EVALUATION_FORM_ROUTES.UPDATE]: (user: IUserFullData) => isAllowedToAccessEvaluationFormUpdate({user}),
		[ORG_STRUCTURE_SETTINGS_ROUTES.ORG_STRUCTURE_UNITS_UPDATE]: (user: IUserFullData) =>
			isAllowedToAccessOrganizationUnitsUpdate({user}),
		[ORG_STRUCTURE_SETTINGS_ROUTES.ORG_STRUCTURE_UPDATE]: (user: IUserFullData) =>
			isAllowedToAccessUpdateOrganizationStructure({user}),
		[BENEFITS_AND_DEDUCTIONS_ROUTES.LIST]: (user: IUserFullData) =>
			isAllowedToAccessBenefitsAndDeductionsListPage({user}),
		[BENEFITS_AND_DEDUCTIONS_ROUTES.CREATE]: (user: IUserFullData) =>
			isAllowedToAccessBenefitsAndDeductionsCreatePage({user}),
		[BENEFITS_AND_DEDUCTIONS_ROUTES.UPDATE]: (user: IUserFullData) =>
			isAllowedToAccessBenefitsAndDeductionsUpdatePage({user}),
		[ALERT_TEMPLATES_ROUTES.ALERT_TEMPLATES]: (user: IUserFullData) => isAllowedToAccessAlertTemplates({user}),
		[JOB_TEMPLATES_ROUTES.JOB_TEMPLATES]: (user: IUserFullData) => isAllowedToAccessJobTemplatePage({user}),
		[ALERT_TEMPLATES_ROUTES.ALERT_TEMPLATES]: (user: IUserFullData) => isAllowedToAccessAlertTemplates({user}),
		[JOB_TEMPLATES_ROUTES.JOB_TEMPLATES_CREATE]: (user: IUserFullData) =>
			isAllowedToAccessJobTemplatesCreate({user}),
		[JOB_TEMPLATES_ROUTES.JOB_TEMPLATES_UPDATE]: (user: IUserFullData) =>
			isAllowedToAccessJobTemplatesUpdate({user}),
		[SETTINGS_STAGES_ROUTES.STAGES_LIST]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
			isAllowedToAccessStagesList({user, websiteSettings}),
		[SETTINGS_STAGES_ROUTES.STAGE_TEMPLATE_UPDATE_ROUTE]: (
			user: IUserFullData,
			websiteSettings?: IWebsiteSettings
		) => isAllowedToAccessStageTemplateUpdatePage({user, websiteSettings}),
		[PAYMENT_GATEWAY_ROUTES.MOYASAR]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
			isAllowedToAccessPaymentGatewayMoyasar({user, websiteSettings})
	},
	screenKey: SCREEN_KEYS.SETTINGS
});
