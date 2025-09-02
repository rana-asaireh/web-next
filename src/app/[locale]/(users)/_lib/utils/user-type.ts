import {UserType} from '@bloovo/web-core/models';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {hasPermissions} from './user-permissions';
import {SUPER_ADMIN} from '../constants/user-roles.constant';

//SETUP:: Implement your own user types

/**
 * Utility methods to check the user's type.
 *
 * These methods are commonly used in route guards and components or pages
 * to conditionally render content or restrict access based on user type.
 */

/**
 * Checks if the user is an admin.
 * This admin contains many roles (recruiter, interviewer, approver, officer, hiring_manager).
 * @param userType - The type of the user.
 * @returns boolean if the user is an admin
 */
export const isAdmin = ({userType}: {userType: UserType}): boolean => {
	return userType === USER_TYPE.ADMIN;
};

export const isJobSeeker = ({userType}: {userType: UserType}): boolean => {
	return userType === USER_TYPE.JOBSEEKER;
};

/**
 * Checks if a user has super admin privileges.
 * This function determines if the `super_admin` permission is present
 * within the user's list of permissions.
 *
 * @param {object} params - The parameters for the function.
 * @param {string[]} [params.userPermissions] - A list of the user's permission keys.
 * @returns {boolean} Returns `true` if the user is a super admin, otherwise `false`.
 */
export const isSuperAdmin = ({
	userPermissions
}: {
	userPermissions?: string[];
}): boolean => {
	return hasPermissions({
		requiredPermissions: [SUPER_ADMIN.key],
		userPermissions: userPermissions as string[]
	});
};
