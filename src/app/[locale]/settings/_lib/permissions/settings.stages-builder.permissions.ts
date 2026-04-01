import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {isSiteEmployer} from '@users/_lib/utils/user-type';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

export const SETTINGS_STAGE_BUILDER_PERMISSIONS = {
	canViewStagesBuilderSettingsList: ({user}: {user: IUserFullData}): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.STAGE_BUILDER_LIST,
				USER_PERMISSIONS.STAGE_BUILDER_CREATE,
				USER_PERMISSIONS.STAGE_BUILDER_UPDATE,
				USER_PERMISSIONS.STAGE_BUILDER_DELETE
			],
			isVisible: isSiteEmployer({user})
		};
	},
	canViewStagesBuilderSettingsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};
		const {stage_templates_enabled} = websiteSettings || {};

		return {
			isVisible:
				!!stage_templates_enabled &&
				(isSiteEmployer({user}) ||
					hasPermissions({
						requiredPermissions: [
							USER_PERMISSIONS.STAGE_BUILDER_LIST,
							USER_PERMISSIONS.STAGE_BUILDER_CREATE,
							USER_PERMISSIONS.STAGE_BUILDER_UPDATE,
							USER_PERMISSIONS.STAGE_BUILDER_DELETE
						],
						userPermissions: userPermissions
					}))
		};
	},
	canCreateStagesBuilderTemplate: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {stage_templates_enabled} = websiteSettings || {};

		return {
			requiredPermissions: [USER_PERMISSIONS.STAGE_BUILDER_CREATE],
			isVisible: !!stage_templates_enabled && isSiteEmployer({user})
		};
	},
	canViewStageTemplateUpdatePage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {stage_templates_enabled} = websiteSettings || {};

		return {
			requiredPermissions: [USER_PERMISSIONS.STAGE_TEMPLATE_UPDATE],
			isVisible:
				!!stage_templates_enabled &&
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.STAGE_TEMPLATE_UPDATE],
					userPermissions: user.permissions || []
				})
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

		return {
			requiredPermissions: [USER_PERMISSIONS.STAGE_BUILDER_DELETE],
			isVisible: !!stage_templates_enabled && isSiteEmployer({user})
		};
	},

	canViewStagesListPage: ({
		user,
		websiteSettings
	}: {
		user?: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions: userPermissions = []} = user || {};
		const {stage_templates_enabled} = websiteSettings || {};

		return {
			isVisible:
				!stage_templates_enabled &&
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.STAGE_BUILDER_LIST],
					userPermissions
				})
		};
	},

	canViewCreateStagePage: ({
		user,
		websiteSettings
	}: {
		user?: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {stage_templates_enabled} = websiteSettings || {};
		const {permissions: userPermissions = []} = user || {};

		return {
			requiredPermissions: [USER_PERMISSIONS.STAGE_BUILDER_CREATE],
			isVisible:
				!stage_templates_enabled &&
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.STAGE_BUILDER_CREATE],
					userPermissions
				})
		};
	},

	canViewUpdateStagePage: ({
		user,
		websiteSettings
	}: {
		user?: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {stage_templates_enabled} = websiteSettings || {};
		const {permissions: userPermissions = []} = user || {};

		return {
			requiredPermissions: [USER_PERMISSIONS.STAGE_BUILDER_UPDATE],
			isVisible:
				!stage_templates_enabled &&
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.STAGE_BUILDER_UPDATE],
					userPermissions
				})
		};
	},

	canDeleteStage: ({
		user,
		websiteSettings
	}: {
		user?: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {stage_templates_enabled} = websiteSettings || {};
		const {permissions: userPermissions = []} = user || {};

		return {
			requiredPermissions: [USER_PERMISSIONS.STAGE_BUILDER_DELETE],
			isVisible:
				!stage_templates_enabled &&
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.STAGE_BUILDER_DELETE],
					userPermissions
				})
		};
	}
};
