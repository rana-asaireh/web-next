import {UserType} from '@bloovo/web-core/models';
import {USER_TYPE} from '@users/_lib/models/user.enum';

//SETUP:: Implement your own user types

/**
 * Utility methods to check the user's type.
 *
 * These methods are commonly used in route guards and components or pages
 * to conditionally render content or restrict access based on user type.
 */

/**
 * Checks if the user is an admin.
 * @param userType - The type of the user.
 * @returns boolean if the user is an admin
 */
export const isAdmin = ({
	userType
}: {
	userType: UserType | undefined;
}): boolean => {
	return userType === USER_TYPE.ADMIN;
};

export const isJobSeeker = ({
	userType
}: {
	userType: UserType | undefined;
}): boolean => {
	return userType === USER_TYPE.JOBSEEKER;
};
