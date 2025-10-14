import {IUserFullData} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access the admin access requests page.
 *
 * @param {Object} params
 * @param {IUserFullData} params.user - The user object containing full user data. (Required)
 * @returns {boolean} True if the user can view the access request settings page, otherwise false.
 */

export const isAllowedToAccessBannedCandidates = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	return !!user;
};
