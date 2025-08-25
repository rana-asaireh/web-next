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
import {SETTINGS_ROUTES} from '@settings/_lib/constants/constants';
import {DASHBOARD_ROUTES} from '@dashboard/_lib/constants/constants';
import {INavItem} from '@core-adapter/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IUserLoginData} from '@users/_lib/models/user-data.interface';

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
			label: 'folders',
			icon: IconFolderFilled,
			route: JOBS_ROUTES.JOBS_LIST(),
			requiredPermissions: [],
			allowedUserTypes: [],
			routesToActivate: []
		},
		{
			label: 'agencies',
			icon: IconBuildingSkyscraper,
			route: JOBS_ROUTES.JOBS_LIST(),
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
			label: 'Career fair events',
			icon: IconSchool,
			routesToActivate: [],
			requiredPermissions: []
		},
		{
			label: t('settings'),
			icon: IconSettings2,
			routesToActivate: [SETTINGS_ROUTES.SECURITY],
			requiredPermissions: []
		}
	];
};
