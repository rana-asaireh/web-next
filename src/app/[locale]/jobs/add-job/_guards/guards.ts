import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access add job based on user details.
 * @param {object} user - The user detail.
 * @returns {boolean} - Returns true if the user is allowed to access add job page.
 */

//TODO:: to implement guard depending on the user later
export const isAllowedToAccessEmployerAddJob = ({
	user: _user
}: {
	user: IUserLightDataWithPermissions;
}): boolean => {
	// if (user) {
	// 	const {type, permissions} = user;

	// }

	return false;
};
