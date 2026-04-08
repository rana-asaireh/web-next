import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {AGENCY_PERMISSIONS} from '@agency/_lib/permissions/agency.permissions';

/**
 * @param {object} params - The parameters including user and websiteSettings.
 * @returns {boolean} - Returns true if the user is allowed to access agency Shared Documents.
 */
export const isAllowedToAccessAgencySharedDocuments = ({user}: {user: IUserFullData}): boolean => {
	const {isVisible = false} = AGENCY_PERMISSIONS.canViewAgencyDetails({user});

	return isVisible;
};
