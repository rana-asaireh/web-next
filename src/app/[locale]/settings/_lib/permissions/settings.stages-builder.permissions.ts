import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {isSiteEmployer, isSuperAdmin} from '@users/_lib/utils/user-type';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

export const SETTINGS_STAGE_BUILDER_PERMISSIONS = {
	canViewStagesBuilderSettingsPage: ({user}: {user: IUserFullData}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			requiredPermissions: [
				USER_PERMISSIONS.STAGE_BUILDER_LIST,
				USER_PERMISSIONS.STAGE_BUILDER_CREATE,
				USER_PERMISSIONS.STAGE_BUILDER_UPDATE,
				USER_PERMISSIONS.STAGE_BUILDER_DELETE
			],
			isVisible: isSiteEmployer({user}) || isSuperAdmin({userPermissions})
		};
	},
	canCreateStagesBuilderList: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.STAGE_BUILDER_CREATE],
		isVisible: isSiteEmployer({user})
	}),
	canUpdateStagesBuilderList: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.STAGE_BUILDER_UPDATE],
		isVisible: isSiteEmployer({user})
	}),
	canDeleteStagesBuilderList: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.STAGE_BUILDER_DELETE],
		isVisible: isSiteEmployer({user})
	}),
	canCreateStagesBuilderTemplate: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {stage_templates_enabled} = websiteSettings || {};
		const {permissions: userPermissions} = user || {};

		return {
			requiredPermissions: [USER_PERMISSIONS.STAGE_BUILDER_CREATE],
			isVisible: (isSiteEmployer({user}) || isSuperAdmin({userPermissions})) && !!stage_templates_enabled
		};
	},
	canUpdateStageBuilderTemplate: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {stage_templates_enabled} = websiteSettings || {};
		const {permissions: userPermissions} = user || {};

		return {
			requiredPermissions: [USER_PERMISSIONS.STAGE_BUILDER_UPDATE],
			isVisible: (isSiteEmployer({user}) || isSuperAdmin({userPermissions})) && !!stage_templates_enabled
		};
	},
	canDeleteStageBuilderTemplate: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {stage_templates_enabled} = websiteSettings || {};
		const {permissions: userPermissions} = user || {};

		return {
			requiredPermissions: [USER_PERMISSIONS.STAGE_BUILDER_DELETE],
			isVisible: (isSiteEmployer({user}) || isSuperAdmin({userPermissions})) && !!stage_templates_enabled
		};
	}
};
