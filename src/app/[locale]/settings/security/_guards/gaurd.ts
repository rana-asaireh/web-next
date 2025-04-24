import {isValidUserType} from '@users/_lib/utils/user-permissions';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';

/**
 * Checks if the user is allowed to access settings-security based on path and user details.
 * @param {object} params - The parameters including path and user.
 * @returns {boolean} - Returns true if the user is allowed to access settings-security.
 */

export const isAllowedToAccessPasswordAndSecurity = ({
	user
}: {
	user: IUserLoginData;
}): boolean => {
	if (user) {
		const {type} = user;

		return isValidUserType({type});
	}

	return false;
};
