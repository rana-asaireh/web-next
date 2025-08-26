import {ElementType} from 'react';
import {
	IconDashboard,
	IconSettings,
	IconUserSearch,
	IconBriefcase
} from '@tabler/icons-react';
import {JOBS_ROUTES} from '@jobs/_lib/constants/constants';
import {DASHBOARD_ROUTES} from '@dashboard/_lib/constants/constants';
import {CANDIDATE_ROUTES} from '@search/_lib/constants/constants';
import {USER_PERMISSIONS} from './user-permissions.constant';

export const PERMISSIONS_GROUPS_ICONS_MAP: Record<string, ElementType> = {
	dashboard: IconDashboard,
	'company-profile': IconBriefcase,
	'candidate-search': IconUserSearch,
	settings: IconSettings,
	jobs: IconBriefcase,
	applications: IconBriefcase
};

export const EMPLOYEE_PERMISSIONS_ROUTE_MAP: Record<string, string> = {
	[USER_PERMISSIONS.DASHBOARD_VIEW]: DASHBOARD_ROUTES.DASHBOARD(),
	[USER_PERMISSIONS.JOB_POST_LIST]: JOBS_ROUTES.JOBS_LIST(),
	[USER_PERMISSIONS.CANDIDATE_SEARCH_LIST]: CANDIDATE_ROUTES.CANDIDATE_SEARCH
};
