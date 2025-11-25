import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';

/**
 * Checks if the user is allowed to access routing docs based on path and user details.
 * @param {object} params - The parameters including path and user.
 * @returns {boolean} - Returns true if the user is allowed to access routing docs.
 */

export const isAllowedToAccessOfferLetterCreate = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	const {isVisible} =
		SETTINGS_OFFERS_PERMISSIONS.canCreateOfferLetterSettingsPage({user});

	return !!isVisible;
};
