import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {
	extractUserPermissionsKeys,
	hasPermissions
} from '@users/_lib/utils/user-permissions';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {isEmployer, isAdmin, isEmployee} from '@users/_lib/utils/user-type';

/**
 * Checks if the user is allowed to access candidate search based on path and user details.
 * @param {object} params - The parameters including path and user.
 * @returns {boolean} - Returns true if the user is allowed to access candidate search.
 */

export const isAllowedToAccessCandidateSearchList = ({
	user
}: {
	user: IUserLoginData;
}): boolean => {
	if (user) {
		const {type, permissions} = user;

		return (
			isEmployer({userType: type}) ||
			isAdmin({userType: type}) ||
			(isEmployee({userType: type}) &&
				hasPermissions({
					userPermissions: extractUserPermissionsKeys({permissions}),
					requiredPermissions: [USER_PERMISSIONS.SEARCH_CANDIDATES]
				}))
		);
	}

	return false;
};
