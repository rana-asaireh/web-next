import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {
	extractUserPermissionsKeys,
	hasPermissions
} from '@users/_lib/utils/user-permissions';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {isEmployee, isEmployer} from '@users/employer/_guards/guard';
import {isAdmin} from '@/core/utils/admin';

/**
 * Checks if the user is allowed to access employer search based on path and user details.
 * @param {object} params - The parameters including path and user.
 * @returns {boolean} - Returns true if the user is allowed to access employer search.
 */

export const isAllowedToAccessEmployerProfileShowProfile = ({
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
