import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {COMPANIES_PERMISSIONS} from '@company/_lib/permissions/company.permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

/**
 * Checks if the user is allowed to access companies list based on user details.
 * @param {object} user - The user detail.
 * @returns {boolean} - Returns true if the user is allowed to access companies list page.
 */
export const isAllowedToAccessCompaniesList = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	return !!COMPANIES_PERMISSIONS.canViewCompaniesList({user, websiteSettings}).isVisible;
};
