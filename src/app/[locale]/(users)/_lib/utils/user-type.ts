import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {UserType} from '@bloovo/web-core/models';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {hasPermissions} from './user-permissions';
import {SUPER_ADMIN} from '../constants/user-roles.constant';
import {IAdminUserData} from '../models/user-data.interface';
import {USER_PERMISSIONS} from '../constants/user-permissions.constant';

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
export const isSuperAdmin = ({userPermissions}: {userPermissions?: string[]}): boolean => {
	return hasPermissions({
		requiredPermissions: [SUPER_ADMIN.key],
		userPermissions: userPermissions as string[]
	});
};

/**
 * Checks if a user is a site manager.
 * A site manager is identified by having multi-employer enabled and either
 * the `is_site_manager` flag set to true or possessing the `SITE_MANAGER_ADMIN` permission.
 * @param {IAdminUserData} user - The user data object.
 * @returns {boolean} Returns `true` if the user is a site manager, otherwise `false`.
 */
export const isSiteManager = ({user}: {user: IUserFullData}): boolean => {
	const {permissions} = user || {};

	return (
		(user as IAdminUserData)?.multi_employer_enabled &&
		((user as IAdminUserData)?.is_site_manager ||
			hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.SITE_MANAGER_ADMIN],
				userPermissions: permissions as string[]
			}))
	);
};

/**
 * Checks if a user is a site employer.
 * A site employer is identified by having multi-employer enabled and either
 * employer_info present or possessing the `EMPLOYER_ADMIN` permission.
 * @param {IAdminUserData} user - The user data object.
 * @returns {boolean} Returns `true` if the user is a site employer, otherwise `false`.
 */
export const isSiteEmployer = ({user}: {user: IUserFullData}): boolean => {
	const {permissions: userPermissions} = user || {};

	return (
		(user as IAdminUserData)?.multi_employer_enabled &&
		(!!(user as IAdminUserData)?.employer_info ||
			hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.EMPLOYER_ADMIN],
				userPermissions: userPermissions as string[]
			}))
	);
};

/**
 * Checks if a user is an employer user.
 * An employer user is identified by having either employer_info or employer present.
 * @param {IUserFullData} user - The user data object.
 * @returns {boolean} Returns `true` if the user is an employer user, otherwise `false`.
 */
export const isEmployerUser = ({user}: {user: IUserFullData}): boolean => {
	return !!((user as IAdminUserData)?.employer_info || (user as IAdminUserData)?.employer);
};

/**
 * Checks if a user is an employer system.
 * An employer system is identified by having either employer_info or employer present.
 * @param {IUserFullData} user - The user data object.
 * @returns {boolean} Returns `true` if the user is an employer system, otherwise `false`.
 */
export const isEmployerSystem = ({user}: {user: IUserFullData}): boolean => {
	return (user as IAdminUserData)?.multi_employer_enabled && isEmployerUser({user});
};

/**
 * Checks if a user is an employer system.
 * An employer system is identified by having either employer_info or employer present.
 * @param {IUserFullData} user - The user data object.
 * @returns {boolean} Returns `true` if the user is an employer system, otherwise `false`.
 */
export const isSiteMangerSystem = ({user}: {user: IUserFullData}): boolean => {
	return (user as IAdminUserData)?.multi_employer_enabled && !isEmployerUser({user});
};

/**
 * Checks if the user is a system admin.
 *
 * @param {object} params - The parameters for the function.
 * @param {UserType} params.userType - The type of the user.
 * @param {UserType[]} [params.allowedUserTypes] - An optional list of user types that are also considered as system admins.
 * @returns {boolean} Returns `true` if the user is a system admin or included in the allowed types, otherwise `false`.
 */
export const isSystemAdmin = ({
	userType,
	allowedUserTypes
}: {
	userType: UserType;
	allowedUserTypes?: UserType[];
}): boolean => {
	if (allowedUserTypes && allowedUserTypes.includes(userType)) {
		return true;
	}

	return userType === USER_TYPE.SYSTEM;
};
