import {JOBS_ROUTES} from '@jobs/_lib/constants/constants';
import {
	IconBriefcaseFilled,
	IconBuildingSkyscraper,
	IconDashboardFilled,
	IconFolderFilled,
	IconSchool,
	IconSettings2,
	IconUserSearch
} from '@tabler/icons-react';
import {CANDIDATE_ROUTES} from '@search/_lib/constants/constants';
import {
	SETTINGS_ROUTES,
	USERS_SETTINGS_ROUTES
} from '@settings/_lib/constants/constants';
import {DASHBOARD_ROUTES} from '@dashboard/_lib/constants/constants';
import {INavItem} from '@core-adapter/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IUserLoginData} from '@users/_lib/models/user-data.interface';
import {FOLDER_ROUTES} from '@/app/[locale]/folders/_lib/constants/constant';
import {AGENCY_ROUTES} from '@/app/[locale]/agency/_lib/constants/constant';
import {CAREER_FAIR_EVENTS_ROUTES} from '@/app/[locale]/career-fair-events/_lib/constants/constant';

export const getMainNavLinks = ({
	t,
	user
}: {
	t: ITranslateFunction;
	user: IUserLoginData;
}): INavItem[] => {
	const allowedUserTypes = [USER_TYPE.ADMIN];

	return [
		{
			label: t('dashboard'),
			icon: IconDashboardFilled,
			route: DASHBOARD_ROUTES.DASHBOARD(user),
			allowedUserTypes: [],
			requiredPermissions: [],
			routesToActivate: []
		},
		{
			label: t('jobs'),
			icon: IconBriefcaseFilled,
			route: JOBS_ROUTES.JOBS_LIST(),
			requiredPermissions: [],
			allowedUserTypes: [],
			routesToActivate: []
		},
		{
			label: t('folders'),
			icon: IconFolderFilled,
			route: FOLDER_ROUTES.FOLDER_LIST,
			requiredPermissions: [],
			allowedUserTypes: [],
			routesToActivate: []
		},
		{
			label: t('agencies'),
			icon: IconBuildingSkyscraper,
			route: AGENCY_ROUTES.AGENCY_LIST,
			requiredPermissions: [],
			allowedUserTypes: [],
			routesToActivate: []
		},
		{
			label: t('candidate_search'),
			icon: IconUserSearch,
			route: CANDIDATE_ROUTES.CANDIDATE_SEARCH,
			requiredPermissions: [],
			allowedUserTypes: allowedUserTypes,
			routesToActivate: []
		},
		{
			label: t('career_fair_events'),
			route: CAREER_FAIR_EVENTS_ROUTES.CAREER_FAIR_EVENTS_LIST,
			icon: IconSchool,
			routesToActivate: [],
			requiredPermissions: []
		},
		{
			label: t('settings'),
			icon: IconSettings2,
			route: USERS_SETTINGS_ROUTES.USERS,
			routesToActivate: [SETTINGS_ROUTES.SECURITY],
			requiredPermissions: []
		}
	];
};
