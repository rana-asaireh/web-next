import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {isAdmin} from '@users/_lib/utils/user-type';

/**
 * Checks if the user is allowed to access dictionary based on path and user type and permission.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access dictionary.
 */

export const isAllowedToAccessAdminDictionary = ({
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
