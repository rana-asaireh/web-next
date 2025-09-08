import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access Add Offer Letters page based on path and user details.
 * @param {object} params - The parameters including path and user.
 * @returns {boolean} - Returns true if the user is allowed to access Add Offer Letters.
 */

//TODO:: to implement guard depending on the user later
export const isAllowedToAccessAddOfferLettersSettings = ({
	user: _user
}: {
	user: IUserLightDataWithPermissions;
}): boolean => {
	// if (user) {
	// 	const {type, permissions} = user;

	// }

	return false;
};
