import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {isAdmin} from '@users/_lib/utils/user-type';

/**
 * Determines if the user has admin privileges to access the jobs list.
 * @param {object} params - The parameters containing user details.
 * @returns {boolean} - Returns true if the user is an admin, otherwise false.
 */

export const isAllowedToAccessAdminJobsList = ({
	user
}: {
	user: IUserLoginData;
}): boolean => {
	if (user) {
		const {type} = user;

		return isAdmin({userType: type});
	}

	return false;
};
