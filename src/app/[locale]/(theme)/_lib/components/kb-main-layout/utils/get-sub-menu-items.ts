import {getSettingsSideMenuLinks} from '@settings/_lib/constants/sub-menu-items';
import {getJobseekerCoursesSideMenuLinks} from '@users/_lib/utils/sub-menu-items';
import {excludeLocaleFromPath} from '@core-adapter/_lib/utils/general';
import {INavItem} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {ROUTES_WITH_SUB_MENU} from '@core-adapter/_lib/constant/general';
import {getAdminJobsSideMenuLinks} from '@jobs/_lib/constants/sub-menu-items';
import {
	getSystemCustomizationSideMenuLinks,
	getSystemFormBuilderSideMenuLinks,
	getSystemWebsiteSettingsSideMenuLinks
} from '@system-admin/_lib/utils/sub-menu-items';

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
	const matchedRoute = ROUTES_WITH_SUB_MENU.find((route) => pathWithoutLocale.startsWith(route));
	const subMenuLinks: Record<string, INavItem[]> = {
		'/settings': getSettingsSideMenuLinks({t, user, websiteSettings}),
		'/jobseeker/courses': getJobseekerCoursesSideMenuLinks({t, user, websiteSettings}),
		'/jobs': getAdminJobsSideMenuLinks({t, user, websiteSettings}),
		'/system-admin/filter-customization': getSystemCustomizationSideMenuLinks({t, user}),
		'/system-admin/job-customization': getSystemCustomizationSideMenuLinks({t, user}),
		'/system-admin/cv-customization': getSystemCustomizationSideMenuLinks({t, user}),
		'/system-admin/form-builder': getSystemFormBuilderSideMenuLinks({t, user, websiteSettings}),
		'/system-admin/website-settings': getSystemWebsiteSettingsSideMenuLinks({t, user})
	};

	return matchedRoute ? subMenuLinks[matchedRoute] : undefined;
};
