import {IUserFullData} from '@users/_lib/models/user-data.interface';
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
	const {isVisible} = FOLDERS_PERMISSIONS.canViewFolderPage({user, websiteSettings});

	return !!isVisible;
};
