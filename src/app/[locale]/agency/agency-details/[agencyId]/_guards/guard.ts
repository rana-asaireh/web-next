import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasSuperAdminPermission} from '@users/_lib/utils/user-permissions';

/**
 * @param {object} params - The parameters including user and websiteSettings.
 * @returns {boolean} - Returns true if the user is allowed to access agency list.
 */
export const isAllowedToAccessAgencyDetails = ({user}: {user: IUserFullData}): boolean => {
	const {permissions: userPermissions, type} = user || {};

	return hasSuperAdminPermission({userPermissions}) || type === 'Agency';
};
