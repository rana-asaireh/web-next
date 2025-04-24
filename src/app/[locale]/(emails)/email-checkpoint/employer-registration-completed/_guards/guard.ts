import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {isEmployer} from '@users/employer/_guards/guard';

/**
 * Checks if the user is allowed to access employer search based on path and user details.
 * @param {object} params - The parameters including path and user.
 * @returns {boolean} - Returns true if the user is allowed to access employer search.
 */

export const isAllowedToAccessEmployerRegistrationSuccessfullyCompleted = ({
	user
}: {
	user: IUserLoginData;
}): boolean => {
	if (user) {
		const {type} = user;

		return isEmployer({userType: type});
	}

	return false;
};
