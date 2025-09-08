import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access dashboard based on user details.
 * @param {object} user - The user detail.
 * @returns {boolean} - Returns true if the user is allowed to access dashboard page.
 */

//TODO:: to implement guard depending on the user later
export const isAllowedToAccessDashboardCandidateAnalytics = ({
	user: _user
}: {
	user?: IUserLightDataWithPermissions;
}): boolean => {
	// if (_user) {
	// const { permissions} = user;
	// console.log('permissions', permissions);
	// }

	return false;
};
