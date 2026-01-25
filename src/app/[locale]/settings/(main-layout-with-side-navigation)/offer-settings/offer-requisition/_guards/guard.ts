import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';

/**
 * Checks if the user is allowed to access OfferRequisition page based on path and user details.
 * @param {object} user - logged in user.
 * @returns {boolean} - Returns true if the user is allowed to access OfferRequisition.
 */

export const isAllowedToAccessOfferRequisition = ({user}: {user: IUserFullData}): boolean => {
	if (user) {
		const {permissions} = user;
		const requiredPermissions =
			SETTINGS_OFFERS_PERMISSIONS.canViewOfferRequisitionSettingsPage().requiredPermissions || [];

		return hasPermissions({
			requiredPermissions,
			userPermissions: permissions
		});
	}

	return false;
};
