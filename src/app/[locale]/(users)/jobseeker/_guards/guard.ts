import {USER_TYPE} from '@/core/constants/general';

/**
 * Checks if the current path belongs to an employer route and if the user is not an employer.
 * @param {string} path - The current path.
 * @param {string} userType - The current user type.
 * @returns {boolean} - Returns true if the user is not allowed to access employer routes.
 */
export const isEmployer = ({userType}: {userType: string}): boolean => {
	return userType === USER_TYPE.EMPLOYER;
};
