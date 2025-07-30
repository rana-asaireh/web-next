import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {isAdmin} from '@users/_lib/utils/user-type';

/**
 * Checks if the current path belongs to an employer route and if the user is not an employer.
 * @param {string} path - The current path.
 * @param {string} userType - The current user type.
 * @returns {boolean} - Returns true if the user is not allowed to access employer routes.
 */

export const isAllowedToAccessEmployersList = ({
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
