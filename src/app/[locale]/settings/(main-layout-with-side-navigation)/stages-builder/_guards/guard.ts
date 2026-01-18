// import {IUserFullData} from '@users/_lib/models/user-data.interface';
// import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
// import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
// import {hasPermissions} from '@users/_lib/utils/user-permissions';

// /**
//  * Guard for Stages Builder list page access, matching Angular ListGuard logic.
//  * Checks STAGE_TEMPLATE_LIST if stage_templates_enabled, otherwise STAGE_BUILDER_LIST.
//  * @param {object} params - The parameters including user and websiteSettings.
//  * @param {IUserFullData} params.user - The user data.
//  * @param {IWebsiteSettings} [params.websiteSettings] - The website settings (optional).
//  * @returns {boolean} - Returns true if the user is allowed to access stages builder settings.
//  */
// export const isAllowedToAccessStagesBuilderList = ({
// 	user,
// 	websiteSettings
// }: {
// 	user: IUserFullData;
// 	websiteSettings?: IWebsiteSettings;
// }): boolean => {
// 	if (!user || !user?.permissions) return false;
// 	const {permissions: userPermissions} = user || {};
// 	const {stage_templates_enabled} = websiteSettings || {};

// 	const requiredPermission = stage_templates_enabled
// 		? USER_PERMISSIONS.STAGE_TEMPLATE_LIST
// 		: USER_PERMISSIONS.STAGE_BUILDER_LIST;

// 	return hasPermissions({
// 		requiredPermissions: [requiredPermission],
// 		userPermissions
// 	});
// };
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SETTINGS_STAGE_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.stages-builder.permissions';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

/**
 * Checks if the user is allowed to access the stages builder list page.
 * @param {object} params - The parameters including user.
 * @param {IUserFullData} params.user - The user data.
 * @returns {boolean} - Returns true if the user is allowed to access stages builder settings.
 */

export const isAllowedToAccessStagesBuilderList = ({user}: {user: IUserFullData}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions} = user;
	const {isVisible} = SETTINGS_STAGE_BUILDER_PERMISSIONS.canViewStagesBuilderSettingsPage({user}) || {};

	return (
		!!isVisible &&
		hasPermissions({
			requiredPermissions: [USER_PERMISSIONS.STAGE_BUILDER_LIST],
			userPermissions: permissions
		})
	);
};
