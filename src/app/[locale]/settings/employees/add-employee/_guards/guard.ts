import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {
	extractUserPermissionsKeys,
	hasPermissions
} from '@users/_lib/utils/user-permissions';
import {isEmployee} from '@users/employer/_guards/guard';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {isEmployer} from '@users/jobseeker/_guards/guard';

/**
 * Checks if the user is allowed to access employer search based on path and user details.
 * @param {object} params - The parameters including path and user.
 * @returns {boolean} - Returns true if the user is allowed to access employer search.
 */

export const isAllowedToAccessAddNewEmployee = ({
	user
}: {
	user: IUserLoginData;
}): boolean => {
	if (user) {
		const {type, permissions} = user;

		return (
			isEmployer({userType: type}) ||
			(isEmployee({userType: type}) &&
				hasPermissions({
					userPermissions: extractUserPermissionsKeys({permissions}),
					requiredPermissions: [
						USER_PERMISSIONS.VIEW_EMPLOYEES,
						USER_PERMISSIONS.ADD_EMPLOYEES
					]
				}))
		);
	}

	return false;
};
