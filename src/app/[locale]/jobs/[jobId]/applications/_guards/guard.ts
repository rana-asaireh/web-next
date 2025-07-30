import {isEmployer, isEmployee} from '@users/_lib/utils/user-type';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {
	extractUserPermissionsKeys,
	hasPermissions
} from '@users/_lib/utils/user-permissions';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {isAdmin} from '@users/_lib/utils/user-type';

/**
 * Checks if the user is allowed to access employer search based on path and user details.
 * @param {object} params - The parameters including path and user.
 * @returns {boolean} - Returns true if the user is allowed to access employer search.
 */

export const isAllowedToAccessApplications = ({
	user
}: {
	user: IUserLoginData;
}): boolean => {
	if (user) {
		const {type, permissions} = user;

		return (
			isAdmin({userType: type}) ||
			isEmployer({userType: type}) ||
			(isEmployee({userType: type}) &&
				hasPermissions({
					userPermissions: extractUserPermissionsKeys({permissions}),
					requiredPermissions: [
						USER_PERMISSIONS.VIEW_JOB_APPLICATIONS
					]
				}))
		);
	}

	return false;
};
