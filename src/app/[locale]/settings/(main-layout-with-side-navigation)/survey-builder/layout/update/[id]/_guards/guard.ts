import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserData} from '@users/_lib/models/user-data.interface';
import {SETTINGS_SURVEY_BUILDER_LAYOUT_PERMISSIONS} from '@settings/_lib/permissions/settings.survey-builder-layout.permissions';

/**
 * Checks if the user is allowed to access survey builder layout update page based on path and user type and permission.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access survey builder update page.
 */

export const isAllowedToAccessSurveyBuilderLayoutUpdate = ({user}: {user: IUserData}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions} = user;

	return hasPermissions({
		requiredPermissions:
			SETTINGS_SURVEY_BUILDER_LAYOUT_PERMISSIONS.canUpdateSurveyBuilderLayout().requiredPermissions ?? [],
		userPermissions: permissions
	});
};
