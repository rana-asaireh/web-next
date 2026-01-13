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
