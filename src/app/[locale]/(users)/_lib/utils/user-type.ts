import {UserType} from '@bloovo/web-core/models';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {hasPermissions} from './user-permissions';
import {SUPER_ADMIN} from '../constants/user-roles.constant';
import {IAdminUserData, IUserFullData} from '../models/user-data.interface';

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

/**
 * Checks if the given user belongs to a multi-employer system.
 * A user is considered part of the multi-employer system if:
 * - They have `multi_employer_enabled` set to true (from admin data), AND
 * - They are recognized as a multi-employer user.
 *
 * @param {IUserFullData} params.user - The full user data object.
 * @returns {boolean} `true` if the user is in a multi-employer system, otherwise `false`.
 */
export const isMultiEmployerSystem = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	const {multi_employer_enabled} = user as IAdminUserData;

	return multi_employer_enabled && isMultiEmployerUser({user});
};

/**
 * Determines whether the given user is a multi-employer user.
 * A user is considered a multi-employer user if they have either:
 * - An `employer_info` object, OR
 * - An `employer` object.
 *
 * @param {IUserFullData} params.user - The full user data object.
 * @returns {boolean} `true` if the user is a multi-employer user, otherwise `false`.
 */
export const isMultiEmployerUser = ({user}: {user: IUserFullData}): boolean => {
	const {employer_info, employer} = user;

	return !!employer_info || !!employer;
};
