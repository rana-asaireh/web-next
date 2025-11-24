import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {SETTINGS_ROUTING_DOCS_PERMISSIONS} from '@settings/_lib/permissions/settings.routing.docs.permissions';

/**
 * Checks if the user is allowed to access routing docs based on path and user details.
 * @param {object} params - The parameters including path and user.
 * @returns {boolean} - Returns true if the user is allowed to access routing docs.
 */

export const isAllowedToAccessRoutingDocsUpdate = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	const {isVisible} =
		SETTINGS_ROUTING_DOCS_PERMISSIONS.canUpdateRoutingDocsSettingsPage({
			user,
			websiteSettings
		});

	return !!isVisible;
};
