import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SETTINGS_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.builder.permissions';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

/**
 * Checks if the user is allowed to access Create Evaluation Form Layout page based on path and user details.
 * @param {object} params - The parameters including path and user.
 * @returns {boolean} - Returns true if the user is allowed to access Create Evaluation Form Layout.
 */

export const isAllowedToAccessCreateEvaluationFormLayout = ({user}: {user: IUserFullData}): boolean => {
	if (user) {
		const {permissions} = user;
		const {requiredPermissions} = SETTINGS_BUILDER_PERMISSIONS.canCreateEvaluationFormLayout() || {};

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
