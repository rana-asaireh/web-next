import {getSettingsSideMenuLinks} from '@settings/_lib/constants/sub-menu-items';
import {getJobseekerCoursesSideMenuLinks} from '@users/_lib/utils/sub-menu-items';
import {excludeLocaleFromPath} from '@core-adapter/_lib/utils/general';
import {INavItem} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

export const getSubMenuLinksByRoute = ({
	pathname,
	t,
	user,
	websiteSettings
}: {
	pathname: string;
	t: ITranslateFunction;
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): INavItem[] | undefined => {
	const pathWithoutLocale = excludeLocaleFromPath({pathname});

	if (pathWithoutLocale.startsWith('/settings')) {
		return getSettingsSideMenuLinks({t, user, websiteSettings});
	}

	if (pathWithoutLocale.startsWith('/jobseeker/courses')) {
		return getJobseekerCoursesSideMenuLinks({
			t,
			user,
			websiteSettings
		});
	}

	return undefined;
};
