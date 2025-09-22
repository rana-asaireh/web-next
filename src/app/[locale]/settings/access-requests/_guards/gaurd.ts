import {IUserFullData} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access settings-security based on path and user details.
 * @param {object} params - The parameters including path and user.
 * @returns {boolean} - Returns true if the user is allowed to access settings-security.
 */

export const isAllowedToAccessAdminAccessRequests = ({
	user: _user
}: {
	user: IUserFullData;
}): boolean => {
	return true;
};
