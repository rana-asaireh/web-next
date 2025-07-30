import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {isAdmin} from '@users/_lib/utils/user-type';

/**
 * Checks if the user is allowed to access dashboard based on user details.
 * @param {object} user - The user detail.
 * @returns {boolean} - Returns true if the user is allowed to access TopKeywordsSearch page.
 */

export const isAllowedToAccessTopAdminKeywordsSearch = ({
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
