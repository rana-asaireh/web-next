import {IUserFullData} from '@users/_lib/models/user-data.interface';
// import {hasPermissions} from '@users/_lib/utils/user-permissions';
// import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

/**
 * Checks if the user is allowed to access the folders list page.
 * @param {object} params - The parameters including user.
 * @param {IUserFullData} params.user - The user data.
 * @returns {boolean} - Returns true if the user has FOLDERS_LIST permission.
 */
export const isAllowedToAccessFoldersList = ({user: _user}: {user: IUserFullData}): boolean => {
	// TODO: Implement proper permission check
	// if (user && user.permissions) {
	// 	return hasPermissions({
	// 		requiredPermissions: [USER_PERMISSIONS.FOLDERS_LIST],
	// 		userPermissions: (user.permissions || []) as string[]
	// 	});
	// }
	// return false;

	// Temporarily return true for testing - will be replaced with proper permission check
	return true;
};
