import {IUserFullData} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access inviews add target profiles based on user permission.
 * @param {object} user - The user object.
 * @returns {boolean} - Returns true if the user is allowed to access inviews add target profiles.
 */

//TODO:: to implement guard depending on the user later in add pr
export const isAllowedToAccessInviewsAddTargetProfiles = ({
	user: _user
}: {
	user: IUserFullData;
}): boolean => {
	// if (user) {
	// 	const {type} = user;

	// }

	return true;
};
