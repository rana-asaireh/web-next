import {USER_TYPE} from '@/core/constants/general';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {isAdmin} from '@core/utils/admin';

/**
 * Checks if the current path belongs to an employer route and if the user is not an employer.
 * @param {string} path - The current path.
 * @param {string} userType - The current user type.
 * @returns {boolean} - Returns true if the user is not allowed to access employer routes.
 */
export const isEmployer = ({userType}: {userType: string}): boolean => {
	return userType === USER_TYPE.EMPLOYER;
};

export const isEmployee = ({userType}: {userType: string}): boolean => {
	return userType === USER_TYPE.EMPLOYEE;
};

export const isAllowedToAccessEmployersList = ({
	user
}: {
	user: IUserLoginData;
}): boolean => {
	if (user) {
		const {type} = user;

		return isAdmin({userType: type});
	}

	return false;
};
