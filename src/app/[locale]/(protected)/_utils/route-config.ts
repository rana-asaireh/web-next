import {getSettingsSideMenuLinks} from '@settings/_lib/constants/sub-menu-items';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {INavItem} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {ALERT_TEMPLATES_ROUTES} from '@settings/_lib/constants/alert-templates.constant';

export const getRouteConfig = ({
	pathname,
	t,
	user,
	websiteSettings
}: {
	pathname: string;
	t: ITranslateFunction;
	user: IUserFullData;
	websiteSettings: IWebsiteSettings;
}): {subItems: INavItem[] | undefined} => {
	const isSettings = pathname.includes('/settings');
	if (isSettings) {
		const baseLayoutPaths = [ALERT_TEMPLATES_ROUTES.ALERT_TEMPLATES, SETTINGS_ROUTES.AUDIT_LOG_SETTINGS];
		const isBase = baseLayoutPaths.some((path) => pathname.includes(path));

		return {
			subItems: isBase ? undefined : getSettingsSideMenuLinks({t, user, websiteSettings})
		};
	}

	return {subItems: undefined};
};
