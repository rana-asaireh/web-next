import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USERS_GROUP_PERMISSIONS} from '@settings/_lib/permissions/settings.users-group.permissions';

/**
 * Checks if the user is allowed to access users group settings page.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access users group settings.
 */
export const isAllowedToAccessUsersGroupSettings = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	return USERS_GROUP_PERMISSIONS.canViewUsersGroupSettings({user}).isVisible!;
};
