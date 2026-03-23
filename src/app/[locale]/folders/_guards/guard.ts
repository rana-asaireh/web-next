import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {FOLDERS_PERMISSIONS} from '@folders/_lib/permissions/folder.permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

/**
 * Checks if the user is allowed to access folders list page based on path and user type and permission.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access folders list page.
 */

export const isAllowedToAccessFoldersList = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions: userPermissions} = user;
	const {requiredPermissions = []} = FOLDERS_PERMISSIONS.canViewFoldersPage({websiteSettings, user});

	return hasPermissions({
		requiredPermissions,
		userPermissions
	});
};
