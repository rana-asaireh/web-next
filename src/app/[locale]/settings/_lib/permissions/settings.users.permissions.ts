import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

export const SETTINGS_USERS_PERMISSIONS = {
	canViewUserRolesSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ROLES_LIST]
	}),
	canViewUserSettingsList: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {delegation_feature} = websiteSettings || {};

		return {
			requiredPermissions: [USER_PERMISSIONS.ADMINS_LIST, USER_PERMISSIONS.ROLES_LIST],
			isVisible:
				delegation_feature ||
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.USERS_GROUP_LIST, USER_PERMISSIONS.ROLES_LIST],
					userPermissions: user.permissions || []
				})
		};
	},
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
					requiredPermissions: [USER_PERMISSIONS.USERS_GROUP_LIST],
					userPermissions: user.permissions || []
				})
		};
	},
	canViewGrantedUsersSettingsPage: ({
		websiteSettings,
		user
	}: {
		websiteSettings?: IWebsiteSettings;
		user?: IUserFullData;
	}): IKbProtectedItem => {
		const {delegation_feature} = websiteSettings || {};
		const {permissions} = user || {};

		return {
			isVisible:
				!!delegation_feature &&
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.ADMINS_LIST],
					userPermissions: permissions || []
				})
		};
	},
	canViewUserGroupsSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.USERS_GROUP_LIST]
	}),
	//users list permissions
	canViewAdminUsersListPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ADMINS_LIST]
	}),
	canUpdateAdminUser: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ADMINS_UPDATE]
	}),
	canDeleteAdminUser: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ADMINS_DELETE]
	}),
	canCreateAdminUser: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ADMINS_CREATE]
	}),
	canExportAdminUsersToExcel: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ADMINS_EXPORT]
	}),
	canDownloadAdminUsersTemplate: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ADMINS_CREATE]
	}),
	canEditGrantedUsers: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ADMINS_UPDATE]
	}),
	canImportAdminUsers: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ADMINS_IMPORT]
	})
};
