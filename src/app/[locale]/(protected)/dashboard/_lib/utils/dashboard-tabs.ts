import {ITranslateFunction} from '@bloovo/web-core/models';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {IDashboardTab} from '@dashboard/_lib/models/dashboard.interface';
import {ADMIN_DASHBOARD_ROUTES} from '@dashboard/_lib/constants/routes.constants';

export const getDashboardTabs = ({t}: {t: ITranslateFunction}): IDashboardTab[] => {
	return [
		{
			value: 'job-analytics',
			label: t('job_analytics'),
			path: getRouteWithLocale({
				route: ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_JOB_ANALYTICS
			})
		},
		{
			value: 'job-requisitions',
			label: t('job_requisitions'),
			path: getRouteWithLocale({
				route: ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_JOB_REQUISITIONS
			})
		},
		{
			value: 'candidate-analytics',
			label: t('candidate_analytics'),
			path: getRouteWithLocale({
				route: ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_CANDIDATE_ANALYTICS
			})
		}
	];
};
