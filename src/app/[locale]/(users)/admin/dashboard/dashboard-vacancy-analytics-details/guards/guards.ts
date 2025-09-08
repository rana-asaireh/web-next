import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access dashboard vacancies details based on user details.
 * @param {object} user - The user detail.
 * @returns {boolean} - Returns true if the user is allowed to access admin dashboard page.
 */

//TODO:: to implement guard depending on the user later
export const isAllowedToAccessDashboardAdminVacanciesDetails = ({
	user: _user
}: {
	user: IUserLightDataWithPermissions;
}): boolean => {
	// if (user) {
	// 	const {type} = user;

	// }

	return false;
};
