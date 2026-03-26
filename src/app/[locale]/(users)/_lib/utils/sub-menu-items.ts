import {ITranslateFunction} from '@bloovo/web-core/models';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {INavItem} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {JOBSEEKER_ROUTES} from '@users/_lib/constants/routes.constants';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_JOBSEEKER_PERMISSIONS} from '@users/_lib/permissions/user.jobseeker.permissions';

export const getJobseekerCoursesSideMenuLinks = ({
	t,
	user,
	websiteSettings
}: {
	t: ITranslateFunction;
	websiteSettings?: IWebsiteSettings;
	user: IUserFullData;
}): INavItem[] => [
	{
		label: t('all_courses'),
		route: getRouteWithLocale({
			route: JOBSEEKER_ROUTES.ALL_COURSES
		}),
		routesToActivate: [JOBSEEKER_ROUTES.ALL_COURSES],
		...USER_JOBSEEKER_PERMISSIONS.canViewJobseekerAllCoursesPage({user, websiteSettings})
	},
	{
		label: t('my_courses'),
		route: JOBSEEKER_ROUTES.MY_COURSES,
		routesToActivate: [JOBSEEKER_ROUTES.MY_COURSES],
		...USER_JOBSEEKER_PERMISSIONS.canViewJobseekerMyCoursesPage({user, websiteSettings})
	}
];
