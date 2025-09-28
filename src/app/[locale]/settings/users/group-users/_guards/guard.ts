import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_GROUPS_PERMISSIONS} from '@settings/_lib/permissions/settings.user-groups.permissions';

/**
 * Checks if the user is allowed to access group users settings page.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access group users settings.
 */
export const isAllowedToAccessGroupUsersSettings = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	return !!USER_GROUPS_PERMISSIONS.canViewUserGroupsSettingsPage({user})
		.isVisible;
};
