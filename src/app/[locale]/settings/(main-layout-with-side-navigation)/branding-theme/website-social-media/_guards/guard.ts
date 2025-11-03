import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {BRANDING_THEME_PERMISSIONS} from '@settings/_lib/permissions/settings.branding-theme.permissions';

export const isAllowedToAccessWebsiteSocialMediaSettings = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	return BRANDING_THEME_PERMISSIONS.canViewBrandingThemePage({user})
		.isVisible!;
};
