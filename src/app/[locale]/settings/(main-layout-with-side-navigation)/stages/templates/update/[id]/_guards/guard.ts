import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SETTINGS_STAGE_TEMPLATES_PERMISSIONS} from '@settings/_lib/permissions/settings.stages.permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

export const isAllowedToAccessStageTemplateUpdatePage = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	const {isVisible = false} =
		SETTINGS_STAGE_TEMPLATES_PERMISSIONS.canViewStageTemplateUpdatePage({user, websiteSettings}) || {};

	return isVisible;
};
