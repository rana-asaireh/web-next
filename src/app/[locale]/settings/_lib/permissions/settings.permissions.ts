import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {
	isEmployerSystem,
	isSiteEmployer,
	isSiteManager,
	isSiteMangerSystem
} from '@users/_lib/utils/user-type';

export const ADMIN_SETTINGS_PERMISSIONS = {
	isViewUserRolesSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ROLES_LIST]
	}),
	isViewUserSettingsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {delegation_feature} = websiteSettings || {};

		return {
			requiredPermissions: [USER_PERMISSIONS.ADMINS_LIST],
			isVisible:
				delegation_feature ||
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.USER_GROUP_LIST],
					userPermissions: user.permissions || []
				})
		};
	},
	isViewGrantedUsersSettingsPage: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {delegation_feature} = websiteSettings || {};

		return {
			isVisible: !!delegation_feature
		};
	},
	isViewUserGroupsSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.USER_GROUP_LIST]
	}),
	isViewAccessRequestSettingsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};
		const {sso_enabled} = websiteSettings || {};

		return {
			isVisible:
				!!sso_enabled &&
				hasPermissions({
					requiredPermissions: [
						USER_PERMISSIONS.ADMIN_ACCESS_REQUEST_LIST
					],
					userPermissions
				})
		};
	},
	isViewHiringProgramsSettingsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};
		const {hiring_program_enabled} = websiteSettings || {};

		return {
			isVisible:
				!!hiring_program_enabled &&
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.HIRING_PROGRAM_LIST],
					userPermissions
				})
		};
	},
	isViewOrganizationSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ORG_STRUCTURE_LIST]
	}),
	isViewDropdownValuesPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions} = user || {};

		return {
			isVisible:
				hasPermissions({
					requiredPermissions: [
						USER_PERMISSIONS.DROPDOWN_VALUES_LIST
					],
					userPermissions: permissions
				}) &&
				(!websiteSettings?.multi_employer_enabled ||
					!isEmployerSystem({user}))
		};
	},
	isViewExpectedMonthlySalarySettingsPage: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {upload_cv_expected_salary_percentage_range_enabled} =
			websiteSettings || {};

		return {
			isVisible: !!upload_cv_expected_salary_percentage_range_enabled
		};
	},
	isViewCompaniesSettingsPage: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {ENABLE_SHARE_WTIH_CLIENT_KEY} = websiteSettings || {};

		return {
			isVisible: !!ENABLE_SHARE_WTIH_CLIENT_KEY
		};
	},
	isViewContractTypeSettingsPage: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {enable_contract_type} = websiteSettings || {};

		return {
			isVisible: !!enable_contract_type
		};
	},
	isViewInternalDatabasePage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions} = user || {};
		const {internal_database} = websiteSettings || {};

		return {
			isVisible:
				!!internal_database &&
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.DROPDOWN_LIST],
					userPermissions: permissions || []
				})
		};
	},
	isViewMultiEmployerSettingsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		return {
			isVisible: isSiteManager({user}) && isSiteMangerSystem({user})
		};
	},
	isViewBannedCandidatesSettingsPage: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {enable_banned_candidate_screen} = websiteSettings || {};

		return {
			isVisible: !!enable_banned_candidate_screen
		};
	},
	isViewOfferSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [
			USER_PERMISSIONS.OFFER_LETTER_LIST,
			USER_PERMISSIONS.OFFER_REQUISITION_CREATE,
			USER_PERMISSIONS.SALARY_SCALE_LEVELS_UPDATE,
			USER_PERMISSIONS.INTERNAL_BENCHMARK_LIST,
			USER_PERMISSIONS.SALARY_BENEFITS_LIST
		]
	}),
	isViewOfferLetterSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.OFFER_LETTER_LIST]
	}),
	isViewRoutingDocsSettingsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {show_routing_docs} = websiteSettings || {};

		return {
			isVisible:
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.ROUTING_DOC_LIST],
					userPermissions: user?.permissions
				}) && !!show_routing_docs
		};
	},
	isViewOfferRequisitionSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.OFFER_REQUISITION_CREATE]
	}),
	isViewSalaryScaleSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [
			USER_PERMISSIONS.SALARY_SCALE_LEVELS_UPDATE,
			USER_PERMISSIONS.INTERNAL_BENCHMARK_LIST,
			USER_PERMISSIONS.SALARY_BENEFITS_LIST
		]
	}),
	isViewSalaryScaleStructureSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SALARY_SCALE_LEVELS_UPDATE]
	}),
	isViewSalaryRangeSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SALARY_RANGE_LIST]
	}),
	isViewSalaryBenefitsSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SALARY_BENEFITS_LIST]
	}),
	isViewInterviewSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [
			USER_PERMISSIONS.INTERVIEW_EXTRA_FIELDS_LIST,
			USER_PERMISSIONS.FACE_TO_FACE_INTERVIEW_EXTRA_FIELDS_LIST
		]
	}),
	isViewInterviewFieldSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.INTERVIEW_EXTRA_FIELDS_LIST]
	}),
	isViewInterviewFaceToFaceSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [
			USER_PERMISSIONS.FACE_TO_FACE_INTERVIEW_EXTRA_FIELDS_LIST
		]
	}),
	isViewJobVacancySettingsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions} = user || {};
		const {job_vacancy_approver_cycle_enabled} = websiteSettings || {};

		return {
			isVisible:
				hasPermissions({
					requiredPermissions: [
						USER_PERMISSIONS.JOB_VACANCY_REQUISITIONS_UPDATE
					],
					userPermissions: permissions || []
				}) && !!job_vacancy_approver_cycle_enabled
		};
	},
	isViewAlertTemplatesSettingsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible:
				hasPermissions({
					requiredPermissions: [
						USER_PERMISSIONS.EMAIL_TEMPLATES_LIST
					],
					userPermissions
				}) && !isEmployerSystem({user})
		};
	},
	isViewJobTemplatesSettingsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible:
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.JOB_TEMPLATES_LIST],
					userPermissions
				}) && !isSiteMangerSystem({user})
		};
	},
	isViewDynamicDocumentsSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.DYNAMIC_DOCUMENT_LIST]
	}),
	canCreateDynamicDocumentsSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.DYNAMIC_DOCUMENT_CREATE]
	}),
	canEditDynamicDocumentsSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.DYNAMIC_DOCUMENT_CREATE]
	}),
	canDeleteDynamicDocumentsSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.DYNAMIC_DOCUMENT_CREATE]
	}),
	isViewStagesBuilderSettingsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => ({
		requiredPermissions: [
			USER_PERMISSIONS.STAGE_BUILDER_LIST,
			USER_PERMISSIONS.STAGE_BUILDER_CREATE,
			USER_PERMISSIONS.STAGE_BUILDER_UPDATE,
			USER_PERMISSIONS.STAGE_BUILDER_DELETE
		],
		isVisible: isSiteEmployer({user})
	}),
	isViewBrandingSettingsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible:
				hasPermissions({
					requiredPermissions: [
						USER_PERMISSIONS.THEME_SETTINGS_LIST,
						USER_PERMISSIONS.EVALUATION_FORM_LAYOUTS_LIST
					],
					userPermissions
				}) && !isEmployerSystem({user})
		};
	},
	isViewQuestionsBuilderPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.QUESTIONNAIRE_LIST]
	}),
	isViewEvaluationFormsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_LIST]
	}),
	isViewEvaluationFormLayoutsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_LAYOUTS_LIST]
	}),
	isViewEvaluationFormThemePage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_THEME_LIST]
	}),
	isViewInviewsSettingsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions} = user || {};
		const {inviews_settings} = websiteSettings || {};

		return {
			isVisible:
				!isEmployerSystem({user}) &&
				!!inviews_settings?.enabled &&
				hasPermissions({
					requiredPermissions: [
						USER_PERMISSIONS.INVIEWS_TARGETED_PROFILE_LIST
					],
					userPermissions: permissions || []
				})
		};
	},
	isViewSurveyBuilderPage: (): IKbProtectedItem => ({
		requiredPermissions: [
			USER_PERMISSIONS.SURVEY_LIST,
			USER_PERMISSIONS.SURVEY_LAYOUTS_LIST,
			USER_PERMISSIONS.SURVEY_THEME_LIST
		]
	}),
	isViewSurveyBuilderListPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SURVEY_LIST]
	}),
	isViewSurveyBuilderLayoutPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SURVEY_LAYOUTS_LIST]
	}),
	isViewSurveyBuilderThemePage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SURVEY_THEME_LIST]
	}),
	isViewVisaManagementSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.VISA_MANAGEMENT_LIST]
	}),
	isViewRemindersSettingsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible:
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.SLA_REMINDER_LIST],
					userPermissions
				}) && !isEmployerSystem({user})
		};
	},
	isViewJobExtraFieldsSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.JOB_EXTRA_FIELDS_LIST]
	}),
	isViewExportableFieldsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EXPORTABLE_FIELDS_LIST]
	}),
	isViewJobPostExportableFieldsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EXPORTABLE_FIELDS_LIST]
	}),
	isViewJobApplicationExportableFieldsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EXPORTABLE_FIELDS_LIST]
	}),
	isViewSortingCriteriaSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SCORING_CRITERIA]
	}),
	isViewDictionarySettingsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible:
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.DICTIONARY_LIST],
					userPermissions
				}) && !isEmployerSystem({user})
		};
	},
	isViewAssessmentBuilderPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ASSESSMENTS_LIST]
	}),
	isViewAuditLogSettingsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible:
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.AUDIT_LOG_LIST],
					userPermissions
				}) && !isEmployerSystem({user})
		};
	},
	isViewAuditSecuritySettingsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible:
				hasPermissions({
					requiredPermissions: [
						USER_PERMISSIONS.AUDIT_LOG_SECURITY_LIST
					],
					userPermissions
				}) && !isEmployerSystem({user})
		};
	}
};
