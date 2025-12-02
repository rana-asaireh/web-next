import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

/**
 * Checks if the user is allowed to access offer letter based on path and user details.
 * @param {object} params - The parameters including path and user.
 * @returns {boolean} - Returns true if the user is allowed to access offer letter.
 */

export const isAllowedToAccessOfferLetterUpdate = ({user}: {user: IUserFullData}): boolean => {
	return hasPermissions({
		requiredPermissions: [USER_PERMISSIONS.OFFER_LETTER_UPDATE],
		userPermissions: user?.permissions
	});
};
