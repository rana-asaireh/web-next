import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {isAdmin} from '@users/_lib/utils/user-type';

/**
 * Checks if the user is allowed to access employer profile based on path and user details.
 * @param {object} params - The parameters including path and user.
 * @returns {boolean} - Returns true if the user is allowed to access employer profile.
 */

export const isAllowedAdminToAccessEmployerProfile = ({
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
