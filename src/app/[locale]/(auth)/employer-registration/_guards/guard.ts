import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';

/**
 * Checks if the user is allowed to access employer search based on path and user details.
 * @param {object} params - The parameters including path and user.
 * @returns {boolean} - Returns true if the user is allowed to access employer search.
 */

//TODO:: to implement guard depending on the user later
export const isAllowedToAccessEmployerRegistration = ({
	user: _user
}: {
	user: IUserLoginData;
}): boolean => {
	// if (user) {
	// 	const {type} = user;

	// }

	return false;
};
