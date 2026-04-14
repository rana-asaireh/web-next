import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserData} from '@users/_lib/models/user-data.interface';
import {SETTINGS_SURVEY_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.survey-builder.permissions';

/**
 * Checks if the user is allowed to access survey builder theme list page based on path and user type and permission.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access survey builder theme list page.
 */

export const isAllowedToAccessSurveyBuilderThemeList = ({user}: {user: IUserData}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions} = user;
	const {requiredPermissions = []} = SETTINGS_SURVEY_BUILDER_PERMISSIONS.canViewSurveyBuilderThemeList();

	return hasPermissions({
		requiredPermissions,
		userPermissions: permissions
	});
};
