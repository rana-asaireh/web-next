import {IUserFullData} from '@users/_lib/models/user-data.interface';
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
	ASSESSMENT_BUILDER_ROUTES,
	OFFER_SETTINGS_ROUTES,
	QUESTION_BUILDER_ROUTES,
	JOB_EXTRA_FIELDS_ROUTES,
	ORG_STRUCTURE_SETTINGS_ROUTES
} from '@settings/_lib/constants/routes.constants';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {isAllowedToAccessReminders} from '@settings/(main-layout-with-side-navigation)/reminders/_guards/guard';
import {isAllowedToAccessDynamicDocumentsList} from '@settings/(main-layout-with-side-navigation)/dynamic-documents/list/_guards/gaurd';
import {isAllowedToAccessCreateDynamicDocument} from '@settings/(main-layout-with-side-navigation)/dynamic-documents/create/_guards/gaurd';
import {isAllowedToAccessVisaManagementList} from '@settings/(main-layout-with-side-navigation)/visa-management/_guards/guard';
import {isAllowedToAccessVisaManagementCreate} from '@settings/(main-layout-with-side-navigation)/visa-management/create/_guards/guard';
import {isAllowedToAccessVisaManagementUpdate} from '@settings/(main-layout-with-side-navigation)/visa-management/update/[id]/_guards/guard';
import {isAllowedToAccessUpdateDynamicDocument} from '@settings/(main-layout-with-side-navigation)/dynamic-documents/update/_guards/gaurd';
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
import {isAllowedToAccessViewRolePage} from '@/app/[locale]/settings/(main-layout-with-side-navigation)/roles/view/_guards/guard';
import {isAllowedToAccessSortingCriteria} from '@settings/(main-layout-with-side-navigation)/sorting-criteria/_guards/guard';
import {isAllowedToAccessJobPostExtraFields} from '@settings/(main-layout-with-side-navigation)/job-post-extra-fields/_guard/guard';
import {isAllowedToAccessCreateJobExtraFields} from '@settings/(main-layout-with-side-navigation)/job-post-extra-fields/create/_guard/guard';
import {isAllowedToAccessUpdateJobExtraFields} from '@settings/(main-layout-with-side-navigation)/job-post-extra-fields/update/[id]/_guard/guard';
import {isAllowedToAccessRoutingDocsList} from '@settings/(main-layout-with-side-navigation)/offer-settings/routing-docs/_guards/guard';
import {isAllowedToAccessRoutingDocsCreate} from '@settings/(main-layout-with-side-navigation)/offer-settings/routing-docs/create/_guards/guard';
import {isAllowedToAccessRoutingDocsUpdate} from '@settings/(main-layout-with-side-navigation)/offer-settings/routing-docs/update/_guards/guard';
import {isAllowedToAccessAdminUserList} from '@settings/(main-layout-with-side-navigation)/users/list/_guards/guard';
import {isAllowedToAccessSurveyBuilderList} from '@settings/(main-layout-with-side-navigation)/survey-builder/list/_guards/guard';
import {isAllowedToAccessSurveyBuilderCreate} from '@settings/(main-layout-with-side-navigation)/survey-builder/list/create/_guards/guard';
import {isAllowedToAccessSurveyBuilderUpdate} from '@settings/(main-layout-with-side-navigation)/survey-builder/list/update/[id]/_guards/guard';
import {isAllowedToAccessGrantedUsersSettingsPage} from '@settings/(main-layout-with-side-navigation)/users/granted-users/_guards/guard';
import {isAllowedToAccessOrganizationStructureSettings} from '@settings/(main-layout-with-side-navigation)/org-structure/_guards/guard';
import {SCREEN_KEYS} from '@settings/_lib/constants/screen-visibility';
import {isScreenVisible} from './utils/screen-visibility';

type GuardFn = (user: IUserFullData, websiteSettings?: IWebsiteSettings) => boolean;

/**
 * Wraps all guard functions in the provided map with a settings screen visibility check.
 * If the settings screen is not visible, the guard returns false (blocks access).
 */
const createSettingsGuards = (guards: Record<string, GuardFn>): IGuards =>
	Object.fromEntries(
		Object.entries(guards).map(([key, guard]): [string, GuardFn] => [
			key,
			(user, websiteSettings) =>
				isScreenVisible({screenVisibility: websiteSettings?.screen_visibility, key: SCREEN_KEYS.SETTINGS}) &&
				guard(user, websiteSettings)
		])
	);

export const SETTINGS_GUARDS: IGuards = createSettingsGuards({
	[SETTINGS_ROUTES.DICTIONARY_SETTINGS]: (user) => isAllowedToAccessAdminDictionary({user}),
	[ADMIN_SETTINGS_ROUTES.ACCESS_REQUESTS]: (user, websiteSettings) =>
		isAllowedToAccessAdminAccessRequests({user, websiteSettings}),
	[SETTINGS_ROUTES.AUDIT_LOG_SETTINGS]: (user) => isAllowedToAccessAdminAuditLogListPage({user}),
	[ADMIN_SETTINGS_ROUTES.REMINDERS]: (user) => isAllowedToAccessReminders({user}),
	[SETTINGS_ROUTES.USER_ROLES]: (user) => isAllowedToAccessRoles({user}),
	[SETTINGS_ROUTES.USER_ROLES_CREATE]: (user) => isAllowedToAccessCreateRolePage({user}),
	[SETTINGS_ROUTES.USER_ROLES_UPDATE]: (user) => isAllowedToAccessUpdateRolePage({user}),
	[SETTINGS_ROUTES.USER_ROLES_VIEW]: (user) => isAllowedToAccessViewRolePage({user}),
	[THEME_SETTINGS_ROUTES.LOGO_AND_THEME]: (user) => isAllowedToAccessThemeSettings({user}),
	[THEME_SETTINGS_ROUTES.WEBSITE_SOCIAL_MEDIA]: (user) => isAllowedToAccessWebsiteSocialMediaSettings({user}),
	[ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_LIST]: (user) => isAllowedToAccessDynamicDocumentsList({user}),
	[ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_CREATE]: (user) => isAllowedToAccessCreateDynamicDocument({user}),
	[ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_UPDATE]: (user) => isAllowedToAccessUpdateDynamicDocument({user}),
	[SETTINGS_ROUTES.QUESTION_BUILDER]: (user) => isAllowedToAccessCreateQuestionBuilder({user}),
	[ADMIN_SETTINGS_ROUTES.BANNED_CANDIDATES]: (user, websiteSettings) =>
		isAllowedToAccessBannedCandidates({user, websiteSettings}),
	[LOOKUPS_VALUES_ROUTES.LOOKUPS_DYNAMIC_ROUTE]: (user) => isAllowedToAccessLookupsSettings({user}),
	[VISA_MANAGEMENT_SETTINGS_ROUTES.VISA_MANAGEMENT]: (user) => isAllowedToAccessVisaManagementList({user}),
	[VISA_MANAGEMENT_SETTINGS_ROUTES.CREATE_VISA]: (user) => isAllowedToAccessVisaManagementCreate({user}),
	[VISA_MANAGEMENT_SETTINGS_ROUTES.UPDATE_VISA]: (user) => isAllowedToAccessVisaManagementUpdate({user}),
	[USERS_SETTINGS_ROUTES.USERS_LIST]: (user) => isAllowedToAccessAdminUserList({user}),
	[USERS_SETTINGS_ROUTES.USERS_GROUP]: (user) => isAllowedToAccessUsersGroupSettings({user}),
	[SETTINGS_ROUTES.AUDIT_LOG_SECURITY_SETTINGS]: (user) => isAllowedToAccessSecurityAuditLogListPage({user}),
	[EXPORTABLE_FIELDS_ROUTES.JOB_POST]: (user) => isAllowedToAccessExportableFieldsSettings({user}),
	[EXPORTABLE_FIELDS_ROUTES.JOB_APPLICATION]: (user) => isAllowedToAccessExportableFieldsSettings({user}),
	[INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES.LIST]: (user) => isAllowedToAccessFaceToFaceInterviewList({user}),
	[INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES.CREATE]: (user) =>
		isAllowedToAccessFaceToFaceInterviewCreate({user}),
	[INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES.UPDATE]: (user) =>
		isAllowedToAccessFaceToFaceInterviewUpdate({user}),
	[INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES.UPDATE_INTERVIEW_EXTRA_FIELDS]: (user) =>
		isAllowedToAccessInterviewSettingsUpdateCustomizingField({user}),
	[INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES.LIST_INTERVIEW_EXTRA_FIELDS]: (user) =>
		isAllowedToAccessInterviewSettingsListCustomizingFields({user}),
	[INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES.CREATE_INTERVIEW_EXTRA_FIELDS]: (user) =>
		isAllowedToAccessInterviewSettingsCreateCustomizingField({user}),
	[JOB_VACANCY_REQUISITION_ROUTES.JOB_VACANCY_REQUISITION]: (user, websiteSettings) =>
		isAllowedToAccessJobVacancyRequisition({user, websiteSettings}),
	[JOB_VACANCY_REQUISITION_ROUTES.JOB_VACANCY_REQUISITION_APPROVERS]: (user, websiteSettings) =>
		isAllowedToAccessJobVacancyRequisition({user, websiteSettings}),
	[INVIEWS_SETTINGS_ROUTES.INVIEWS_LIST]: (user, websiteSettings) =>
		isAllowedToAccessInviewsTargetProfiles({user, websiteSettings}),
	[INVIEWS_SETTINGS_ROUTES.ADD_INVIEWS_TARGET_PROFILE]: (user) => isAllowedToAccessInviewsAddTargetProfiles({user}),
	[INVIEWS_SETTINGS_ROUTES.EDIT_INVIEWS_TARGET_PROFILE]: (user) => isAllowedToAccessInviewsEditTargetProfiles({user}),
	[USERS_SETTINGS_ROUTES.GRANTED_USERS]: (user, websiteSettings) =>
		isAllowedToAccessGrantedUsersSettingsPage({user, websiteSettings}),
	[ADMIN_SETTINGS_ROUTES.SORTING_CRITERIA]: (user) => isAllowedToAccessSortingCriteria({user}),
	[ASSESSMENT_BUILDER_ROUTES.LIST]: (user) => isAllowedToAccessAssessmentBuilderList({user}),
	[ASSESSMENT_BUILDER_ROUTES.UPDATE]: (user) => isAllowedToAccessAssessmentBuilderUpdate({user}),
	[ASSESSMENT_BUILDER_ROUTES.CREATE]: (user) => isAllowedToAccessAssessmentBuilderCreate({user}),
	[OFFER_SETTINGS_ROUTES.OFFER_REQUISITION]: (user) => isAllowedToAccessOfferRequisition({user}),
	[OFFER_SETTINGS_ROUTES.OFFER_REQUISITION_TYPE]: (user) => isAllowedToAccessOfferRequisition({user}),
	[QUESTION_BUILDER_ROUTES.CREATE_QUESTION_BUILDER]: (user) => isAllowedToAccessCreateQuestionBuilder({user}),
	[QUESTION_BUILDER_ROUTES.EDIT_QUESTION_BUILDER]: (user) => isAllowedToAccessUpdateQuestionBuilder({user}),
	[QUESTION_BUILDER_ROUTES.QUESTION_BUILDER_LIST]: (user) => isAllowedToAccessQuestionBuilderList({user}),
	[JOB_EXTRA_FIELDS_ROUTES.LIST_JOB_EXTRA_FIELDS]: (user) => isAllowedToAccessJobPostExtraFields({user}),
	[JOB_EXTRA_FIELDS_ROUTES.CREATE_JOB_EXTRA_FIELDS]: (user) => isAllowedToAccessCreateJobExtraFields({user}),
	[JOB_EXTRA_FIELDS_ROUTES.UPDATE_JOB_EXTRA_FIELDS]: (user) => isAllowedToAccessUpdateJobExtraFields({user}),
	[SETTINGS_SURVEY_BUILDER_ROUTES.LIST]: (user) => isAllowedToAccessSurveyBuilderList({user}),
	[SETTINGS_SURVEY_BUILDER_ROUTES.CREATE]: (user) => isAllowedToAccessSurveyBuilderCreate({user}),
	[SETTINGS_SURVEY_BUILDER_ROUTES.UPDATE]: (user) => isAllowedToAccessSurveyBuilderUpdate({user}),
	[OFFER_SETTINGS_ROUTES.ROUTING_DOCS_LIST]: (user, websiteSettings) =>
		isAllowedToAccessRoutingDocsList({user, websiteSettings}),
	[OFFER_SETTINGS_ROUTES.ROUTING_DOCS_CREATE]: (user, websiteSettings) =>
		isAllowedToAccessRoutingDocsCreate({user, websiteSettings}),
	[OFFER_SETTINGS_ROUTES.ROUTING_DOCS_UPDATE]: (user, websiteSettings) =>
		isAllowedToAccessRoutingDocsUpdate({user, websiteSettings}),
	[ORG_STRUCTURE_SETTINGS_ROUTES.ORG_STRUCTURE]: (user) => isAllowedToAccessOrganizationStructureSettings({user})
});
