import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {
	extractUserPermissionsKeys,
	hasPermissions
} from '@users/_lib/utils/user-permissions';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {isEmployee, isEmployer} from '@users/employer/_guards/guard';

/**
 * Checks if the user is allowed to access NewJobTemplate page based on path and user details.
 * @param {object} params - The parameters including path and user.
 * @returns {boolean} - Returns true if the user is allowed to access NewJobTemplate.
 */

export const isAllowedToAccessEditJobTemplateSettings = ({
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
						USER_PERMISSIONS.VIEW_JOB_TEMPLATES,
						USER_PERMISSIONS.EDIT_JOB_TEMPLATES
					]
				}))
		);
	}

	return false;
};
