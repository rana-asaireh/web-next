import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {COMPANIES_PERMISSIONS} from '@graduates/_lib/permissions/graduates.permissions';

/**
 * Checks if the user is allowed to access companies list based on user details.
 * @param {object} user - The user detail.
 * @returns {boolean} - Returns true if the user is allowed to access companies list page.
 */
export const isAllowedToAccessCompaniesList = ({user}: {user: IUserFullData}): boolean => {
	const {permissions} = user ?? {};

	return hasPermissions({
		requiredPermissions: COMPANIES_PERMISSIONS.canViewCompaniesList().requiredPermissions || [],
		userPermissions: permissions
	});
};
