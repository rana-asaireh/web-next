import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';

/**
 * Checks if the user is allowed to access offer letter list based on path and user details.
 * @param {object} params - The parameters including path and user.
 * @returns {boolean} - Returns true if the user is allowed to access offer letter list.
 */

export const isAllowedToAccessOfferLetterList = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	const {isVisible} =
		SETTINGS_OFFERS_PERMISSIONS.canViewOfferLetterSettingsPage({user});

	return !!isVisible;
};
