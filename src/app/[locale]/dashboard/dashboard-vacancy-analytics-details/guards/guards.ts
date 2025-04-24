import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {
	extractUserPermissionsKeys,
	hasPermissions
} from '@users/_lib/utils/user-permissions';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {isEmployee, isEmployer} from '@users/employer/_guards/guard';

/**
 * Checks if the user is allowed to access dashboard vacancies details based on user details.
 * @param {object} user - The user detail.
 * @returns {boolean} - Returns true if the user is allowed to access dashboard page.
 */

export const isAllowedToAccessDashboardVacanciesDetails = ({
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
					requiredPermissions: [USER_PERMISSIONS.VIEW_DASHBOARD]
				}))
		);
	}

	return false;
};
