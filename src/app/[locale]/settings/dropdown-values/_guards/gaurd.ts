import {IUserLoginData} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access DropdownValuesSettings page based on path and user details.
 * @param {object} params - The parameters including path and user.
 * @returns {boolean} - Returns true if the user is allowed to access DropdownValuesSettings.
 */

//TODO:: to implement guard depending on the user later
export const isAllowedToAccessDropdownValuesSettings = ({
	user: _user
}: {
	user: IUserLoginData;
}): boolean => {
	// if (user) {
	// 	const {type, permissions} = user;

	// }

	return true;
};
