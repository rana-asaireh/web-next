import {USER_TYPE} from '@users/_lib/models/user.enum';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {isEmployerSystem} from '@users/_lib/utils/user-type';

export const ADMIN_SETTINGS_PERMISSIONS = {
	canViewAdminSettingsPage: (): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.ADMIN]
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
	canViewVisaManagementSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.VISA_MANAGEMENT_LIST]
	}),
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
	})
};
