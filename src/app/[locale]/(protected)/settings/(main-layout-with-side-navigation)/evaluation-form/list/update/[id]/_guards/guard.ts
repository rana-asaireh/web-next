import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserData} from '@users/_lib/models/user-data.interface';
import {SETTINGS_EVALUATION_FORM_PERMISSIONS} from '@settings/_lib/permissions/settings.evaluation-form.permissions';

/**
 * Checks if the user is allowed to access evaluation form update page based on path and user type and permission.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access evaluation form update page.
 */

export const isAllowedToAccessEvaluationFormUpdate = ({user}: {user: IUserData}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions} = user;

	return hasPermissions({
		requiredPermissions:
			SETTINGS_EVALUATION_FORM_PERMISSIONS.canUpdateEvaluationFormList().requiredPermissions ?? [],
		userPermissions: permissions
	});
};
