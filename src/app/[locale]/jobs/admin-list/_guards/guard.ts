import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';

/**
 * Determines if the user has admin privileges to access the jobs list.
 * @param {object} params - The parameters containing user details.
 * @returns {boolean} - Returns true if the user is an admin, otherwise false.
 */

//TODO:: to implement guard depending on the user later
export const isAllowedToAccessAdminJobsList = ({
	user: _user
}: {
	user: IUserLightDataWithPermissions;
}): boolean => {
	// if (user) {
	// 	const {type} = user;

	// }

	return false;
};
