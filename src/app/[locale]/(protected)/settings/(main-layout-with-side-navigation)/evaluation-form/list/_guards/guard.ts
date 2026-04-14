import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserData} from '@users/_lib/models/user-data.interface';
import {SETTINGS_EVALUATION_FORM_PERMISSIONS} from '@settings/_lib/permissions/settings.evaluation-form.permissions';

/**
 * Checks if the user is allowed to access evaluation form list page based on path and user type and permission.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access evaluation form list page.
 */

export const isAllowedToAccessEvaluationFormList = ({user}: {user: IUserData}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions} = user;

	return hasPermissions({
		requiredPermissions: SETTINGS_EVALUATION_FORM_PERMISSIONS.canViewEvaluationFormList().requiredPermissions ?? [],
		userPermissions: permissions
	});
};
