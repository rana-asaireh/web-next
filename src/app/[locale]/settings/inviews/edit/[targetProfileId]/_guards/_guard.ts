import {IUserFullData} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access inviews edit target profiles based on user permission.
 * @param {object} user - The user object.
 * @returns {boolean} - Returns true if the user is allowed to access inviews edit target profiles.
 */

//TODO:: to implement guard depending on the user later in edit pr
export const isAllowedToAccessInviewsEditTargetProfiles = ({
	user: _user
}: {
	user: IUserFullData;
}): boolean => {
	// if (user) {
	// 	const {type} = user;

	// }

	return true;
};
