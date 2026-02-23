import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {COMPANIES_PERMISSIONS} from '@graduates/_lib/permissions/graduates.permissions';

/**
 * Checks if the user is allowed to access companies list based on user details.
 * @param {object} user - The user detail.
 * @returns {boolean} - Returns true if the user is allowed to access companies list page.
 */
export const isAllowedToAccessCompaniesList = ({user}: {user: IUserFullData}): boolean => {
	return !!COMPANIES_PERMISSIONS.canViewCompaniesList({user}).isVisible;
};
