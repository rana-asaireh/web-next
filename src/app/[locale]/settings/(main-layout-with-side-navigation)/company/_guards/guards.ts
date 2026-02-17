import {IUserFullData} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access add job based on user details.
 * @param {object} user - The user detail.
 * @returns {boolean} - Returns true if the user is allowed to access add job page.
 */

//TODO:: to implement guard depending on the user later
export const isAllowedToAccessCompaniesList = ({user: _user}: {user: IUserFullData}): boolean => {
	// if (user) {
	// 	const {type, permissions} = user;

	// } //TODO: to be update on api permissions integration

	return true;
};
