import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

/**
 * Checks if the user is allowed to access Add Offer Letters page based on path and user details.
 * @param {object} params - The parameters including path and user.
 * @returns {boolean} - Returns true if the user is allowed to access Add Offer Letters.
 */

//TODO:: to implement guard depending on the user later
export const isAllowedToAccessCreateDynamicDocument = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	if (user) {
		const {permissions} = user;
		const {requiredPermissions} =
			SETTINGS_OFFERS_PERMISSIONS.canCreateDynamicDocumentsSettingsPage() ||
			{};

		return (
			!!requiredPermissions &&
			hasPermissions({
				userPermissions: permissions,
				requiredPermissions
			})
		);
	}

	return false;
};
