import {IUserFullData} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access dictionary based on path and user type and permission.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access dictionary.
 */

//TODO:: to implement guard depending on the user later
export const isAllowedToAccessAdminDictionary = ({
	user: _user
}: {
	user: IUserFullData;
}): boolean => {
	// if (user) {
	// 	// const {permissions} = user;

	// 	// return hasPermissions({
	// 	// 	requiredPermissions: DICTIONARY_PERMISSIONS.DICTIONARY_LIST(),
	// 	// 	userPermissions: permissions
	// 	// });
	// }

	return true;
};
