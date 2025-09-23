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
	canViewUserRolesSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ROLES_LIST]
	}),
	canViewUserSettingsPage: ({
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
	canViewGrantedUsersSettingsPage: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {delegation_feature} = websiteSettings || {};

		return {
			isVisible: !!delegation_feature
		};
	},
	canViewUserGroupsSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.USER_GROUP_LIST]
	}),
	canViewAccessRequestSettingsPage: ({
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
	canViewHiringProgramsSettingsPage: ({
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
	canViewOrganizationSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ORG_STRUCTURE_LIST]
	}),
	canViewDropdownValuesPage: ({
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
	canViewExpectedMonthlySalarySettingsPage: ({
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
	canViewCompaniesSettingsPage: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {ENABLE_SHARE_WTIH_CLIENT_KEY} = websiteSettings || {};

		return {
			isVisible: !!ENABLE_SHARE_WTIH_CLIENT_KEY
		};
	},
	canViewContractTypeSettingsPage: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {enable_contract_type} = websiteSettings || {};

		return {
			isVisible: !!enable_contract_type
		};
	},
	canViewInternalDatabasePage: ({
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
	canViewMultiEmployerSettingsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		return {
			isVisible: isSiteManager({user}) && isSiteMangerSystem({user})
		};
	},
	canViewBannedCandidatesSettingsPage: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {enable_banned_candidate_screen} = websiteSettings || {};

		return {
			isVisible: !!enable_banned_candidate_screen
		};
	},
	canViewOfferSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [
			USER_PERMISSIONS.OFFER_LETTER_LIST,
			USER_PERMISSIONS.OFFER_REQUISITION_CREATE,
			USER_PERMISSIONS.SALARY_SCALE_LEVELS_UPDATE,
			USER_PERMISSIONS.INTERNAL_BENCHMARK_LIST,
			USER_PERMISSIONS.SALARY_BENEFITS_LIST
		]
	}),
	canViewOfferLetterSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.OFFER_LETTER_LIST]
	}),
	canViewRoutingDocsSettingsPage: ({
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
	canViewOfferRequisitionSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.OFFER_REQUISITION_CREATE]
	}),
	canViewSalaryScaleSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [
			USER_PERMISSIONS.SALARY_SCALE_LEVELS_UPDATE,
			USER_PERMISSIONS.INTERNAL_BENCHMARK_LIST,
			USER_PERMISSIONS.SALARY_BENEFITS_LIST
		]
	}),
	canViewSalaryScaleStructureSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SALARY_SCALE_LEVELS_UPDATE]
	}),
	canViewSalaryRangeSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SALARY_RANGE_LIST]
	}),
	canViewSalaryBenefitsSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SALARY_BENEFITS_LIST]
	}),
	canViewInterviewSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [
			USER_PERMISSIONS.INTERVIEW_EXTRA_FIELDS_LIST,
			USER_PERMISSIONS.FACE_TO_FACE_INTERVIEW_EXTRA_FIELDS_LIST
		]
	}),
	canViewInterviewFieldSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.INTERVIEW_EXTRA_FIELDS_LIST]
	}),
	canViewInterviewFaceToFaceSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [
			USER_PERMISSIONS.FACE_TO_FACE_INTERVIEW_EXTRA_FIELDS_LIST
		]
	}),
	canViewJobVacancySettingsPage: ({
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
	canViewAlertTemplatesSettingsPage: ({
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
	canViewJobTemplatesSettingsPage: ({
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
	canViewDynamicDocumentsSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.DYNAMIC_DOCUMENT_LIST]
	}),
	canViewStagesBuilderSettingsPage: ({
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
	canViewBrandingSettingsPage: ({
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
	canViewQuestionsBuilderPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.QUESTIONNAIRE_LIST]
	}),
	canViewEvaluationFormsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_LIST]
	}),
	canViewEvaluationFormLayoutsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_LAYOUTS_LIST]
	}),
	canViewEvaluationFormThemePage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_THEME_LIST]
	}),
	canViewInviewsSettingsPage: ({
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
	canViewSurveyBuilderPage: (): IKbProtectedItem => ({
		requiredPermissions: [
			USER_PERMISSIONS.SURVEY_LIST,
			USER_PERMISSIONS.SURVEY_LAYOUTS_LIST,
			USER_PERMISSIONS.SURVEY_THEME_LIST
		]
	}),
	canViewSurveyBuilderListPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SURVEY_LIST]
	}),
	canViewSurveyBuilderLayoutPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SURVEY_LAYOUTS_LIST]
	}),
	canViewSurveyBuilderThemePage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SURVEY_THEME_LIST]
	}),
	canViewVisaManagementSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.VISA_MANAGEMENT_LIST]
	}),
	canViewRemindersSettingsPage: ({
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
	canViewJobExtraFieldsSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.JOB_EXTRA_FIELDS_LIST]
	}),
	canViewExportableFieldsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EXPORTABLE_FIELDS_LIST]
	}),
	canViewJobPostExportableFieldsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EXPORTABLE_FIELDS_LIST]
	}),
	canViewJobApplicationExportableFieldsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EXPORTABLE_FIELDS_LIST]
	}),
	canViewSortingCriteriaSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SCORING_CRITERIA]
	}),
	canViewDictionarySettingsPage: ({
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
	canViewAssessmentBuilderPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ASSESSMENTS_LIST]
	}),
	canViewAuditLogSettingsPage: ({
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
	canViewAuditSecuritySettingsPage: ({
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
