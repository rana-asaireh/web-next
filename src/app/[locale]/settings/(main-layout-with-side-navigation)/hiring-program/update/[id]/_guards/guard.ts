import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

/**
 * Checks if the user is allowed to access hiring program update page based on permissions and website settings.
 * @param {object} params - The parameters including user and websiteSettings.
 * @returns {boolean} - Returns true if the user is allowed to access hiring program update page.
 */
export const isAllowedToAccessHiringProgramUpdate = ({
	user,
	websiteSettings
}: {
	user: IUserData;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions} = user;
	const {hiring_program_enabled} = websiteSettings || {};

	return (
		!!hiring_program_enabled &&
		hasPermissions({
			requiredPermissions: [USER_PERMISSIONS.HIRING_PROGRAM_UPDATE],
			userPermissions: permissions
		})
	);
};
