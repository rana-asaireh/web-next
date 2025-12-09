import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {SETTINGS_HIRING_PROGRAM_PERMISSIONS} from '@settings/_lib/permissions/settings.hiring-program.permissions';

/**
 * Checks if the user is allowed to access hiring program create page based on permissions and website settings.
 * @param {object} params - The parameters including user and websiteSettings.
 * @returns {boolean} - Returns true if the user is allowed to access hiring program create page.
 */
export const isAllowedToAccessHiringProgramCreate = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	return SETTINGS_HIRING_PROGRAM_PERMISSIONS.canViewHiringProgramsSettingsPage({
		user,
		websiteSettings
	}).isVisible!;
};
