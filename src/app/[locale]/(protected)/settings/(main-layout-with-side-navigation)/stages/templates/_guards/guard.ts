import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SETTINGS_STAGE_TEMPLATES_PERMISSIONS} from '@settings/_lib/permissions/settings.stages.permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

export const isAllowedToAccessStageTemplatesList = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	if (!user || !user?.permissions) return false;
	const {isVisible} =
		SETTINGS_STAGE_TEMPLATES_PERMISSIONS.canViewStageTemplatesListPage({user, websiteSettings}) || {};

	return !!isVisible;
};
