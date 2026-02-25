import {USER_TYPE} from '@users/_lib/models/user.enum';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {isAdmin, isEmployerSystem, isSuperAdmin} from '@users/_lib/utils/user-type';
import {SCREEN_KEYS} from '@system-admin/_lib/constants/screen-visibility';
import {isScreenVisible} from '@settings/_lib/utils/screen-visibility';

export const ADMIN_SETTINGS_PERMISSIONS = {
	canViewAdminSettingsPage: ({
		websiteSettings,
		user
	}: {
		websiteSettings?: IWebsiteSettings;
		user?: IUserFullData;
	}): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.ADMIN],
		isVisible:
			isScreenVisible({screenVisibility: websiteSettings?.screen_visibility, key: SCREEN_KEYS.SETTINGS}) &&
			isAdmin({userType: user?.type!})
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
					requiredPermissions: [USER_PERMISSIONS.ADMIN_ACCESS_REQUEST_LIST],
					userPermissions
				})
		};
	},
	canEditAccessRequestStatusItem: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ADMIN_ACCESS_REQUEST_UPDATE_STATUS]
	}),
	canViewBannedCandidatesSettingsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};
		const {enable_banned_candidate_screen} = websiteSettings || {};

		return {
			isVisible: isSuperAdmin({userPermissions}) && !!enable_banned_candidate_screen
		};
	},
	canDeleteEditBannedCandidatesSettings: (): {
		allowedUserTypes: string[];
	} => ({
		allowedUserTypes: [USER_TYPE.ADMIN]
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
					requiredPermissions: [USER_PERMISSIONS.JOB_VACANCY_REQUISITIONS_UPDATE],
					userPermissions: permissions || []
				}) && !!job_vacancy_approver_cycle_enabled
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
					requiredPermissions: [USER_PERMISSIONS.INVIEWS_TARGETED_PROFILE_LIST],
					userPermissions: permissions || []
				})
		};
	},
	canViewJobExtraFieldsSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.JOB_EXTRA_FIELDS_LIST]
	}),
	canViewExportableFields: (): IKbProtectedItem => ({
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
	canViewDictionarySettingsPage: ({user}: {user: IUserFullData}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible:
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.DICTIONARY_LIST],
					userPermissions
				}) && !isEmployerSystem({user})
		};
	},
	canViewAuditLogSettingsPage: ({user}: {user: IUserFullData}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible:
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.AUDIT_LOG_LIST],
					userPermissions
				}) && !isEmployerSystem({user})
		};
	},
	canViewAuditSecuritySettingsPage: ({user}: {user: IUserFullData}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible:
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.AUDIT_LOG_SECURITY_LIST],
					userPermissions
				}) && !isEmployerSystem({user})
		};
	},
	canViewAccessRequestModal: (): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.ADMIN]
	})
};
