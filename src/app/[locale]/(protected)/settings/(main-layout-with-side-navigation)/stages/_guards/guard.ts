import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SETTINGS_STAGES_PERMISSIONS} from '@settings/_lib/permissions/settings.stages.permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

export const isAllowedToAccessStagesList = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	const {isVisible = false} = SETTINGS_STAGES_PERMISSIONS.canViewStagesListPage({user, websiteSettings}) || {};

	return isVisible;
};
