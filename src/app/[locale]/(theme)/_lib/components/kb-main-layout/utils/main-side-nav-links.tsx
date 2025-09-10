import {JOBS_ROUTES} from '@jobs/_lib/constants/constants';
import {
	IconBriefcase,
	IconBuilding,
	IconDashboard,
	IconFolder,
	IconSchool,
	IconSettings,
	IconUser
} from '@tabler/icons-react';
import {CANDIDATE_ROUTES} from '@search/_lib/constants/constants';
import {
	SETTINGS_ROUTES,
	USERS_SETTINGS_ROUTES
} from '@settings/_lib/constants/constants';
import {
	ADMIN_DASHBOARD_ROUTES,
	DASHBOARD_ROUTES
} from '@dashboard/_lib/constants/constants';
import {INavItem} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IUserLoginData} from '@users/_lib/models/user-data.interface';
import {FOLDER_ROUTES} from '@folders/_lib/constants/constant';
import {AGENCY_ROUTES} from '@agency/_lib/constants/constant';
import {CAREER_FAIR_EVENTS_ROUTES} from '@career/_lib/constants/constant';
import {DASHBOARD_PERMISSIONS} from '@dashboard/_lib/permissions/dashboard.permissions';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {JOBSEEKER_ROUTES} from '@users/_lib/constants/constants';
import {isSiteEmployer, isSiteManager} from '@users/_lib/utils/user-type';

export const getMainSideNavLinks = ({
	t,
	user
}: {
	t: ITranslateFunction;
	user: IUserLoginData;
}): INavItem[] => {
	const {permissions} = user || {};

	// The item will be displayed if any of the following conditions are true:
	// - The current userType is included in allowedUserTypes
	// - The current user's permissions satisfy requiredPermissions
	// - The current user's roles satisfy requiredRoles
	// - isVisible is set to true

	return [
		{
			label: t('dashboard'),
			icon: IconDashboard,
			route: DASHBOARD_ROUTES.DASHBOARD(user as IUserLoginData),
			requiredPermissions: DASHBOARD_PERMISSIONS.VIEW_DASHBOARD_PAGE,
			routesToActivate: [
				ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_JOB_ANALYTICS,
				ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_CANDIDATE_ANALYTICS,
				ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_JOB_REQUISITIONS
			],
			isVisible:
				isSiteManager({
					user,
					userPermissions: permissions
				}) ||
				isSiteEmployer({
					user,
					userPermissions: permissions
				})
		},
		{
			label: t('jobs'),
			icon: IconBriefcase,
			route: JOBS_ROUTES.JOBS_LIST(),
			allowedUserTypes: [USER_TYPE.ADMIN],
			requiredPermissions: [],
			routesToActivate: []
		},
		{
			label: t('profile'),
			icon: IconUser,
			route: JOBSEEKER_ROUTES.JOBSEEKER_PROFILE,
			allowedUserTypes: [USER_TYPE.JOBSEEKER],
			requiredPermissions: [],
			routesToActivate: []
		},
		{
			label: t('folders'),
			icon: IconFolder,
			route: FOLDER_ROUTES.FOLDER_LIST,
			requiredPermissions: [],
			allowedUserTypes: [USER_TYPE.ADMIN],
			routesToActivate: []
		},
		{
			label: t('agencies'),
			icon: IconBuilding,
			route: AGENCY_ROUTES.AGENCY_LIST,
			requiredPermissions: [],
			allowedUserTypes: [],
			routesToActivate: []
		},
		{
			label: t('candidate_search'),
			icon: IconUser,
			route: CANDIDATE_ROUTES.CANDIDATE_SEARCH,
			requiredPermissions: [],
			allowedUserTypes: [],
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
			icon: IconSettings,
			route: USERS_SETTINGS_ROUTES.USERS,
			routesToActivate: [SETTINGS_ROUTES.SECURITY],
			requiredPermissions: []
		}
	];
};
