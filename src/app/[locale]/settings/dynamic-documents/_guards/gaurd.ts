import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';

/**
 * Checks if the user is allowed to access settings-security based on path and user details.
 * @param {object} params - The parameters including path and user.
 * @returns {boolean} - Returns true if the user is allowed to access settings-security.
 */

//TODO:: to implement guard depending on the user later
export const isAllowedToDynamicDocuments = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	return SETTINGS_OFFERS_PERMISSIONS.canViewDynamicDocumentsSettingsPage({
		user
	}).isVisible!;
};
