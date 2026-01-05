import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {AGENCY_PERMISSIONS} from '@agency/_lib/permissions/agency.permissions';

/**
 * Checks if the user is allowed to access the agency list page.
 * Replaces Angular ListGuard
 *
 * @param {object} params - The parameters including user and websiteSettings.
 * @returns {boolean} - Returns true if the user is allowed to access agency list.
 */
export const isAllowedToAccessAgencyList = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	return AGENCY_PERMISSIONS.canViewAgencyPage({user, websiteSettings}).isVisible!;
};
