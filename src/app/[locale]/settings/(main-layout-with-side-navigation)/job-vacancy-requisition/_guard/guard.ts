import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {ADMIN_SETTINGS_PERMISSIONS} from '@settings/_lib/permissions/settings.permissions';

export const isAllowedToAccessJobVacancyRequisition = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	const {isVisible} =
		ADMIN_SETTINGS_PERMISSIONS.canViewJobVacancySettingsPage({
			user,
			websiteSettings
		});

	return !!isVisible;
};
