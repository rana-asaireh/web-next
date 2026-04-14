import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {SETTINGS_EVALUATION_FORM_PERMISSIONS} from '@settings/_lib/permissions/settings.evaluation-form.permissions';

/**
 * Checks if the user is allowed to access Create Evaluation Form Layout page based on path and user details.
 * @param {object} params - The parameters including path and user.
 * @returns {boolean} - Returns true if the user is allowed to access Create Evaluation Form Layout.
 */

export const isAllowedToAccessCreateEvaluationFormLayout = ({user}: {user: IUserFullData}): boolean => {
	if (user) {
		const {permissions} = user;
		const {requiredPermissions} = SETTINGS_EVALUATION_FORM_PERMISSIONS.canCreateEvaluationFormLayout() || {};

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
