import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {SETTINGS_DYNAMIC_DOCUMENTS_PERMISSIONS} from '@settings/_lib/permissions/settings.dynamic-documents.permissions';

/**
 * Checks if the user is allowed to access settings-security based on path and user details.
 * @param {object} params - The parameters including path and user.
 * @returns {boolean} - Returns true if the user is allowed to access settings-security.
 */

export const isAllowedToAccessDynamicDocumentsList = ({user}: {user: IUserFullData}): boolean => {
	if (user) {
		const {permissions} = user;
		const {requiredPermissions} =
			SETTINGS_DYNAMIC_DOCUMENTS_PERMISSIONS.canViewDynamicDocumentsSettingsPage() || {};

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
