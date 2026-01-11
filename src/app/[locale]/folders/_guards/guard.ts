import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {FOLDERS_PERMISSIONS} from '@folders/_lib/permissions/folders-list.permissions';

/**
 * Checks if the user is allowed to access folders list page based on path and user type and permission.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access folders list page.
 */
export const isAllowedToAccessFoldersList = ({user}: {user: IUserFullData}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions} = user;
	const {requiredPermissions = []} = FOLDERS_PERMISSIONS.canViewFolderPage();

	return hasPermissions({
		requiredPermissions: requiredPermissions,
		userPermissions: permissions
	});
};
