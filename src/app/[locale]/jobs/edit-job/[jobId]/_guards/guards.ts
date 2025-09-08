import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access edit job based on user details.
 * @param {object} user - The  user details.
 * @returns {boolean} - Returns true if the user is allowed to access edit job.
 */

//TODO:: to implement guard depending on the user later
export const isAllowedToAccessEmployerEditJob = ({
	user: _user
}: {
	user: IUserLightDataWithPermissions;
}): boolean => {
	// if (user) {
	// 	const {type, permissions} = user;

	// }

	return false;
};
