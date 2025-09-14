import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access admin dashboard based on user details.
 * @param {object} user - The user detail.
 * @returns {boolean} - Returns true if the user is Admin
 */

//TODO:: to implement guard depending on the user later
export const isAllowedAccessToAdminDashboard = ({
	user: _user
}: {
	user: IUserLightDataWithPermissions;
}): boolean => {
	// if (user) {
	// 	const {type} = user;

	// }

	return false;
};
