import {ITranslateFunction} from '@bloovo/web-core/models';
import {getSettingsSideMenuLinks} from '../constants/sub-menu-items';
import {IWebsiteSettings} from '../models/website-settings.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {findFirstAccessibleRoute} from '@auth/_lib/utils/accessible-routes';

export const getDefaultSettingsPage = (
	t: ITranslateFunction,
	user: IUserFullData,
	websiteSettings?: IWebsiteSettings
): string | undefined => {
	const settingsItems = getSettingsSideMenuLinks({t, user, websiteSettings});

	return findFirstAccessibleRoute(settingsItems, user);
};
