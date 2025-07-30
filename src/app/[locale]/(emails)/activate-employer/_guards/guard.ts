import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {isAdmin} from '@users/_lib/utils/user-type';

/**
 * Checks if the user is allowed to access employer activation page.
 * @param user - Logged in user data.
 */
export const isAllowedToAccessAdminActivateEmployerAccount = ({
	user
}: {
	user: IUserLoginData;
}): boolean => {
	if (!user) return false;
	const {type} = user;

	return isAdmin({userType: type});
};
