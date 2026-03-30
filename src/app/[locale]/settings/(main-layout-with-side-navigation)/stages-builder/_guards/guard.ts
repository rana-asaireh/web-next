import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SETTINGS_STAGE_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.stages-builder.permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

/**
 * Checks if the user is allowed to access the stages builder list page.
 * @param {object} params - The parameters including user.
 * @param {IUserFullData} params.user - The user data.
 * @returns {boolean} - Returns true if the user is allowed to access stages builder settings.
 */

export const isAllowedToAccessStagesBuilder = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	if (!user || !user?.permissions) return false;
	const {isVisible} =
		SETTINGS_STAGE_BUILDER_PERMISSIONS.canViewStagesBuilderSettingsPage({user, websiteSettings}) || {};

	return !!isVisible;
};
